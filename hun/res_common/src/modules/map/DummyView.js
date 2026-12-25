/**
 * NR: Mộc nhân (bãi tập) — nút ở góc dưới phải bản đồ chương. Chọn đội hình rồi đánh 5 mộc nhân (đủ 5 vị trí) không bao giờ
 * mất máu, không đánh trả (vẫn dính choáng / giảm tốc / câm lặng... như tướng thường), để thử sát thương / chiêu. Trận chạy hoàn toàn ở máy (không gọi server, không tốn thể lực, không thưởng).
 *
 * - Hình: res/character/*_19990 (tools/add_dummy.py: đứng yên / bị đánh), ảnh mặt res/nr_hero/head_19990.png,
 *   nút: res/nr_tool/dummy_icon.png.
 * - Đơn vị mộc nhân: BattleUnit.nrDummy (BattleUnit.js: setHp giữ đầy máu + cộng sát thương vào NrDummy.dmg,
 *   onProcess chạy buff / debuff rồi dừng trước bước ra đòn) ; Hero.nrDummy -> mã hình 19990 (Hero.getHeroAwakenIconId).
 * - Không giới hạn thời gian (đồng hồ đếm lên); người chơi bấm tạm dừng -> Thoát: NrDummy.showResult (tổng sát thương,
 *   sát thương / giây, thời gian) rồi về sảnh.
 */
var NrDummy = {
    MODEL: "19990",
    NPC: [15203],   // chỉ số nền (quái thường), máu / thủ ghi đè
    COUNT: 5,       // số mộc nhân (đủ 5 vị trí đội hình)
    dmg: 0,
    hits: 0,

    buttonFrame: function() {
        var name = "nr_dummy_icon.png";
        if (!cc.spriteFrameCache.getSpriteFrame(name)) {
            var tex = cc.textureCache.addImage("res/nr_tool/dummy_icon.png");
            if (!tex) return null;
            var s = tex.getContentSize();
            cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, s.width, s.height)), name);
        }
        return "#" + name;
    },

    // nút trên bản đồ chương (MapMain.init_bg)
    addMapButton: function(mapLayer, bg) {
        var frame = NrDummy.buttonFrame();
        var btn = NumUnit.initButtonUI(frame || UiRes.button_small_blue_up, frame || UiRes.button_small_blue_down, function() {
            // như màn chọn đội của ải (FightGoView): gắn vào MainScene z26, nằm dưới thanh tiền phía trên
            (mapLayer._targe || mapLayer).addChild(new DummyEmbattleView(), 26);
        }, mapLayer);
        // thu nhỏ + nâng lên để chữ "Mộc Nhân" nằm trong khung bản đồ (không bị viền dưới che)
        btn.setScale(0.8);
        btn.setPosition(bg.width - 85, 150);
        NumUnit.nrPressFx(btn);
        bg.addChild(btn, 6);
        var lb = NumUnit.initLabelYellow(btn.width / 2, 14, btn, 28, LANSTR.nr_dummy_title || "Mộc Nhân");
        lb.setLocalZOrder(2);
        return btn;
    },

    createUnit: function() {
        var mu = null;
        for (var i = 0; i < NrDummy.NPC.length && !mu; i++) {
            var id = NrDummy.NPC[i];
            if (Config.hero[id] && Config.heroQuality[1] && Config.heroQuality[1][id])
                mu = MonsterUnitGenerater.gen(id, 1, 1, false);
        }
        if (!mu && gamePlayer.getHeros.length) {
            var h = gamePlayer.getHeros[0];
            mu = MonsterUnitGenerater.gen(h.config.id, 1, 1, false);
        }
        if (!mu) return null;
        mu.nrDummy = true;
        mu.hero.nrDummy = true;
        mu.setMaxHp(999999999);
        mu.setHp(999999999);
        mu.physicDef = mu.magicDef = 0;
        mu.hero.physicDef = mu.hero.magicDef = 0;
        mu.dropItem = [];
        mu.dropMoney = 0;
        return mu;
    },

    // Bảng kết quả, bấm OK về sảnh. Gọi khi người chơi thoát (ExitBattlePanel, now = true) — trận không giới hạn thời gian
    // (BattleManager: battleModle.nrDummy) — hoặc FightScene.onBattleEnd (dự phòng).
    fmt: function(n) { return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }, // 1980115 -> 1.980.115

    goMain: function() {
        Loading.loadRes(res_main, function() {
            cc.director.runScene(new MainScene());
        });
    },

    showResult: function(scene, now, ms) {
        if (ms === undefined) ms = BattleManager.shared().battleTime();
        var sec = Math.max(1, Math.round((ms || 1000) / 1000));
        var bm = BattleManager.shared().battleModle;
        var total = 0, own = (bm && (bm.attackGroupBackup && bm.attackGroupBackup.length ? bm.attackGroupBackup : bm.attackGroup)) || [];
        for (var o = 0; o < own.length; o++) total += Math.max(0, Math.floor(own[o].dmgTotal || 0));
        var goMain = NrDummy.goMain;
        var show = function() {
            // bảng "Dữ liệu" (sát thương xuất ra từng tướng) như cuối các trận khác; đóng bảng = về sảnh
            if (typeof FightEndDataView !== "undefined" && bm) try {
                var View = FightEndDataView.extend({ onClose: function() { this.removeFromParent(true); goMain(); } });
                var v = new View({ attackGroupBackup: (bm.attackGroupBackup && bm.attackGroupBackup.length) ? bm.attackGroupBackup : bm.attackGroup,
                                   defenceGroupBackup: [] });
                cc.director.getRunningScene().addChild(v, 200);
                // cột phải (vốn là "Bên địch", không có dữ liệu): thay bằng tiêu đề Mộc Nhân + tổng / giây / thời gian
                var cx = WINSIZE.width / 2 + 115, kids = v.getChildren().slice(0);
                for (var k = 0; k < kids.length; k++) if (Math.abs(kids[k].x - cx) < 2) kids[k].setVisible(false);
                var tt = NumUnit.initLabel(cx, WINSIZE.height / 2 + 200, v, 26, LANSTR.nr_dummy_title || "Mộc Nhân", cc.color.YELLOW, null, 0, 0, 0.5);
                tt.setLocalZOrder(5);
                var rows = [(LANSTR.nr_dummy_total || "Tổng sát thương"), NrDummy.fmt(total),
                            (LANSTR.nr_dummy_dps || "Sát thương / giây"), NrDummy.fmt(total / sec),
                            (LANSTR.nr_dummy_time || "Thời gian"), sec + "s"];
                for (var r = 0; r < rows.length; r++) {
                    var rl = NumUnit.initLabel(cx, WINSIZE.height / 2 + 120 - r * 44 - Math.floor(r / 2) * 20, v, r % 2 ? 30 : 24,
                        rows[r], r % 2 ? cc.color(255, 255, 255) : cc.color(255, 230, 120), null, 0, 0, 0.5);
                    rl.setLocalZOrder(5);
                }
                return;
            } catch (eView) { cc.log("[NrDummy] data view: " + eView + " " + (eView && eView.stack)); }
            var msg = (LANSTR.nr_dummy_result || "Tổng sát thương: {0}\nSát thương / giây: {1}\nThời gian: {2} giây")
                .replace("{0}", NrDummy.fmt(total)).replace("{1}", NrDummy.fmt(total / sec)).replace("{2}", String(sec));
            try { NumUnit.confirm(msg, goMain, false); } catch (eC) { cc.log("[NrDummy] confirm: " + eC); goMain(); }
        };
        if (now) show(); else juggler.delayCall(show, 1.5, scene);
    }
};

// Chọn đội hình đánh mộc nhân: dùng màn chọn đội của ải (FightEmbattleView), mượn cảnh nền của ải đầu tiên.
var DummyEmbattleView = FightEmbattleView.extend({
    ctor: function() {
        var cid = 50011;
        if (!Config.chapter[cid]) {
            for (var k in Config.chapter) { cid = Config.chapter[k].id || k; break; }
        }
        this._super(cid, 1);
    },

    prepareBattleRequest: function() {
        if (typeof this.normalizeArmy === "function") this.normalizeArmy();
        this.resetBattleData();
        var uid = 0;
        for (var i = 0; i < this.army_arr.length; i++) {
            var bu = new BattleUnit(this.army_arr[i].origin, this.army_arr[i].origin.maxhp, 0);
            bu.id = ++uid;
            this.atkGroup.push(bu);
        }
        var bm = new BattleModle();
        var atkg = [];
        for (var j = 0; j < this.atkGroup.length; j++) atkg.push(this.atkGroup[j].clone());
        bm.attackGroup = atkg;
        bm.attackGroupBackup = bm.attackGroup.slice(0);
        // 5 mộc nhân đứng đủ 5 vị trí đội hình phòng thủ (BattleManager xếp theo dplace[0..4])
        for (var d = 0; d < NrDummy.COUNT; d++) {
            var mu = NrDummy.createUnit();
            if (!mu) break;
            mu.id = ++uid;
            bm.defenceGroup.push(mu);
        }
        if (!bm.defenceGroup.length) { Loading.remove(); return; }
        bm.nrDummy = true;
        bm.chapterid = 0;
        bm.alldrop = [];
        collectBattleModel(bm);
        this.bmlist.push(bm);
        Loading.remove();
        NrDummy.dmg = 0;
        NrDummy.hits = 0;
        this.onStart();
    },

    onStart: function() {
        var scene = (this._chapterData && this._chapterData.scene_id ? String(this._chapterData.scene_id).split("/")[0] : "1001");
        var bg = "res/background/bg_" + scene + ".jpg";
        var resources = NumUnit.prepareLoadingRes(this.bmlist).concat(res_fight).concat([bg]);
        var _this = this;
        Loading.loadRes(resources, function() {
            var fs = new FightScene();
            fs.setBattleData([bg], _this.bmlist, null, false, true, undefined, Math.floor(Math.random() * 1e9));
            cc.director.runScene(fs);
        });
    }
});
