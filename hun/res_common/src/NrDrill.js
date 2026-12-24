// Luyện Skill (nút LUYỆN SKILL ở màn chọn chế độ đấu trường). Một bài gồm 3 bước:
//   1. Xem: từng chiêu của 3 tướng, tung vào mộc nhân.  2. Đoán: hỏi tác dụng chiêu / chiêu này của ai, sai thì hỏi lại cuối lượt.
//   3. Dùng: chọn 1 trong 4 tướng cho một tình huống, server mô phỏng trận, client phát lại rồi giải thích.
// Server: server/features/skill_drill.js. Câu mô tả chiêu: NrDrillText.js. Bước 1-2 chạy trong FightScene thật (bm.nrDrill).
// Nạp sau mọi file trận nên bọc thẳng vào prototype có sẵn, không sửa file trận. ES5.

var NrDrill = {
    _back: false,     // về MainScene thì mở lại màn luyện
    last: null,       // kết quả trận bước 3 chờ hiện
    sit: null,        // tình huống bước 3 chờ hiện (chọn ở màn chính: mô phỏng trận dùng chung BattleManager nên không chạy được trong sân tập)
    text: function(id, i) { return NR_DRILL_TEXT[id][i]; },
    name: function(id) { var h = Config.hero[id]; return h && h.name ? String(h.name) : "Ninja " + id; },
    // cấu hình chiêu thứ i (0..4): bản thức tỉnh nếu có
    skill: function(id, i) {
        var h = Config.hero[id];
        return Config.skill[h["skill_id_" + (i + 6)]] || Config.skill[h["skill_id_" + (i + 1)]];
    },
    val: function(cfg, k) { return Number(cfg.getValByKey(k)) || 0; },
    passive: function(id, i) { return this.val(this.skill(id, i), "type") === SKILLTYPE_PASSIVE; },
    // Chiêu không thể trình diễn trước mộc nhân: hồi sinh địch đã chết, chiêu chỉ nổ khi tự chết, nội tại
    canShow: function(id, i) { var c = this.skill(id, i); return !this.passive(id, i) && c.id !== 30114 && c.id !== 30474; },

    // gọi server, tự gỡ listener; owner là node đang sống
    call: function(owner, cmd, args, cb, fail) {
        if (owner._nrBusy) return;
        owner._nrBusy = true;
        var end = function() { owner._nrBusy = false; EventDispatcher.shared().removeListenerByDelgate(owner, cmd); };
        var timer = function() { if (owner._nrBusy) { end(); if (fail) fail(NR_T("Mất kết nối, thử lại")); } };
        EventDispatcher.shared().addListener(cmd, function(c, packet) {
            end();
            owner.unschedule(timer);
            if (!packet || packet.error) { if (fail) fail((packet && packet.error && packet.error.msg) || NR_T("Không thực hiện được")); return; }
            cb(packet.data);
        }, owner);
        owner.scheduleOnce(timer, 60);
        Netty.shared().sendPackage(cmd, args);
    },

    open: function() {
        try { Loading.addPlist(["res/hero_head.plist"]); } catch (e) { cc.log("drill plist: " + e); }
        var v = new NrDrillView();
        cc.director.getRunningScene().addChild(v, 10000);
        return v;
    },
    goMain: function() {
        this._back = true;
        Loading.loadRes(res_main, function() { cc.director.runScene(new MainScene()); });
    },

    // ---- vào sân tập: d là trả lời của SkillDrillStart
    startStage: function(d) {
        var bm = new BattleModle(), recs = JSON.parse(d.heros), uid = 0, i;
        for (i = 0; i < recs.length; i++) {
            var h = new Hero(Config.hero[recs[i].hero_id]);
            h.initUpdate(recs[i]);
            h.status = Hero.HERO_HAD;
            var u = new BattleUnit(h, h.maxhp, 0);
            u.id = ++uid;
            bm.attackGroup.push(u);
        }
        bm.attackGroupBackup = bm.attackGroup.slice(0);
        for (i = 0; i < 4; i++) {
            var mu = NrDummy.createUnit();
            if (!mu) break;
            mu.id = ++uid;
            bm.defenceGroup.push(mu);
        }
        bm.defenceGroupBackup = bm.defenceGroup.slice(0);
        bm.nrDummy = true;      // không giới hạn thời gian, mộc nhân đứng gần
        bm.nrDrill = { d: d, want: null };
        bm.chapterid = 0;
        bm.alldrop = [];
        collectBattleModel(bm);
        return bm;
    },
    runStage: function(d) {
        var bm = this.startStage(d), bg = "res/background/bg_1001.jpg";
        if (!bm.defenceGroup.length) { NumUnit.prompts(NR_T("Không mở được sân tập")); return; }
        Loading.loadRes(NumUnit.prepareLoadingRes([bm]).concat(res_fight).concat([bg]), function() {
            var fs = new FightScene();
            fs.setBattleData([bg], [bm], null, false, false, undefined, Math.floor(Math.random() * 1e9));
            cc.director.runScene(fs);
        });
    },

    unitOf: function(bm, id) {
        for (var i = 0; i < bm.attackGroupBackup.length; i++) if (bm.attackGroupBackup[i].hero.config.id == id) return bm.attackGroupBackup[i];
        return null;
    },
    // yêu cầu tung chiêu i của tướng id; BattleAI.getIdea (bọc bên dưới) và tick() lo phần còn lại
    cast: function(bm, id, i) {
        bm.nrDrill.want = null;
        var u = this.unitOf(bm, id), cfg = this.skill(id, i);
        if (!u || !this.canShow(id, i)) return false;
        bm.nrDrill.want = { u: u, id: cfg.id, ult: this.val(cfg, "type") === SKILLTYPE_DRIVING, t: 0 };
        return true;
    },
    wantSkill: function(w) {
        var sks = w.u.hero.getSkills();
        for (var i = 0; i < sks.length; i++) if (sks[i].config.id == w.id) return sks[i];
        return null;
    },
    // mỗi khung hình trong sân tập: giữ mộc nhân đầy máu, không ai tự tung chiêu cuối ngoài người được gọi
    tick: function(bm) {
        var mgr = BattleManager.shared(), w = bm.nrDrill.want, i, u;
        if (!mgr.isBattleInRunning) return;
        for (i = 0; i < bm.defenceGroupBackup.length; i++) { u = bm.defenceGroupBackup[i]; u.setHp(u.getMaxHp()); }
        for (i = 0; i < bm.attackGroupBackup.length; i++) {
            u = bm.attackGroupBackup[i];
            if (u.getHp() < u.getMaxHp() * 0.4) u.setHp(Math.floor(u.getMaxHp() * 0.6));   // để thấy được chiêu hồi máu
            if (!w || w.u !== u) u.setPower(0);
        }
        if (!w || w.cast) return;
        u = w.u;
        if (u.isCastingSkill > 0 || u.inSkillPowerStatus || u.inSkillGuildStatus) return;
        if (!w.ult) { u.roundCoolDown = 0; return; }
        // chiêu cuối đi đường castSkill như khi bấm avatar; chưa tới tầm thì getIdea cho đi bộ lại gần
        u.roundCoolDown = 3000;
        u.setPower(u.getMaxPower());
        if (!mgr.clientSkillCastList.length) mgr.clientSkillCastList.push({ unit_id: u.id });
    },
    onCast: function(bm, unit, act) {
        var w = bm.nrDrill.want;
        if (w && !w.cast && unit === w.u && act && act.skill && act.skill.config.id >= 20000) w.cast = true;
    }
};

// ---------------------------------------------------------------- gắn vào engine và màn trận
(function() {
    var idea = BattleAI.prototype.getIdea;
    BattleAI.prototype.getIdea = function(bm, unit, mature) {
        var st = bm && bm.nrDrill;
        if (!st) return idea.apply(this, arguments);
        var w = st.want;
        if (!w || w.cast || w.u !== unit) return null;
        var sk = NrDrill.wantSkill(w);
        if (!sk) return null;
        if (sk.config.getValByKey("type") == SKILLTYPE_CDRANDOMLINK) {
            var ids = [];
            for (var i = 1; i <= 3; i++) if (sk.config.getValByKey("var_" + i + "_effect") > 0) ids.push(sk.config.getValByKey("var_" + i + "_effect"));
            var sub = new Skill(Config.skill[ids[unit.getRdn(ids.length)]]);
            sub.setLevel(sk.getLevel());
            sub.status = 0;
            sub.sourceskill = sk;
            sk = sub;
        }
        var r = new BattleIdea(), t = this.getTargets(bm, unit, sk);
        r.skill = sk;
        r.target = t.t;
        r.appendTargets = t.ta;
        return r.target ? r : null;
    };
    // BattleUnit.canCastSkill đọc thẳng nextidea.target: avatar dò chiêu lúc không ai được gọi thì trả "chưa tung được"
    var can = BattleUnit.prototype.canCastSkill;
    BattleUnit.prototype.canCastSkill = function(bmg) {
        var bm = bmg && bmg.battleModle, w = bm && bm.nrDrill && bm.nrDrill.want;
        if (bm && bm.nrDrill && (!w || w.cast || w.u !== this || !w.ult || !bmg.getIdea(this, true))) return false;
        return can.apply(this, arguments);
    };
    if (typeof FightLayer !== "undefined") {
        var ready = FightLayer.prototype.onDataReady, end = FightLayer.prototype.onBattleEnd;
        FightLayer.prototype.onDataReady = function() {
            ready.apply(this, arguments);
            var bm = this.bmList[0];
            if (bm && bm.nrDrill) this.addChild(new NrDrillStage(this, bm), -1);
        };
        FightLayer.prototype.onBattleEnd = function(key, list) {
            if (list && list[0] && list[0].nrDrill) { NrDrill.goMain(); return; }
            return end.apply(this, arguments);
        };
    }
    if (typeof NrDummy !== "undefined") {
        var show = NrDummy.showResult;
        NrDummy.showResult = function() {   // nút Thoát của bảng tạm dừng
            var bm = BattleManager.shared().battleModle;
            if (bm && bm.nrDrill) { NrDrill.goMain(); return; }
            return show.apply(this, arguments);
        };
    }
    if (typeof MainSceneLayer !== "undefined") {
        var enter = MainSceneLayer.prototype.onEnter;
        MainSceneLayer.prototype.onEnter = function() {
            enter.apply(this, arguments);
            if (NrDrill._back) { NrDrill._back = false; this.scheduleOnce(function() { NrDrill.open(); }, 0.3); }
        };
    }
    if (typeof ArenaModeView !== "undefined") {
        var init = ArenaModeView.prototype.initLayer;
        ArenaModeView.prototype.initLayer = function() {
            init.apply(this, arguments);
            try {
                var self = this, pad = new NrDrillPad(this);
                pad.button(this, WINSIZE.width - 84 - 95, WINSIZE.height - 106, 190, 42, NR_T("LUYỆN SKILL"), function() { self.scheduleOnce(function() { NrDrill.open(); }, 0); }, NR_DRILL_C.go, 19);
            } catch (e) { cc.log("drill button: " + e); }
        };
    }
})();

// ---------------------------------------------------------------- vẽ: khung màu + chữ, nút bắt chạm theo hình chữ nhật (không cần plist)
var NR_DRILL_C = {
    bg: cc.color(12, 20, 32, 250), box: cc.color(24, 36, 54, 245), btn: cc.color(46, 66, 96, 255), go: cc.color(196, 104, 24, 255),
    ok: cc.color(34, 122, 66, 255), bad: cc.color(150, 44, 44, 255), off: cc.color(34, 42, 54, 255),
    text: cc.color(240, 236, 224), dim: cc.color(160, 174, 192), gold: cc.color(255, 214, 110)
};
// swallow: nuốt mọi chạm (màn phủ kín)
function NrDrillPad(node, swallow) {
    this.items = [];
    var self = this, down = null;
    cc.eventManager.addListener(cc.EventListener.create({
        event: cc.EventListener.TOUCH_ONE_BY_ONE, swallowTouches: true,
        onTouchBegan: function(touch) { down = self.hit(touch.getLocation()); return !!down || !!swallow; },
        onTouchEnded: function(touch) {
            var it = down;
            down = null;
            if (it && self.hit(touch.getLocation()) === it) { try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ } it.cb(); }
        }
    }), node);
}
NrDrillPad.prototype = {
    hit: function(p) {
        for (var i = this.items.length - 1; i >= 0; i--) {
            var it = this.items[i], q = it.node.convertToNodeSpace(p);
            if (q.x >= 0 && q.y >= 0 && q.x <= it.w && q.y <= it.h) return it;
        }
        return null;
    },
    clear: function() { this.items = []; },
    label: function(parent, s, x, y, size, color, w, align) {
        var n = w ? new cc.LabelTTF(String(s), "Arial", size, cc.size(w, 0), align === undefined ? cc.TEXT_ALIGNMENT_CENTER : align) : new cc.LabelTTF(String(s), "Arial", size);
        n.setPosition(x, y);
        n.setColor(color || NR_DRILL_C.text);
        parent.addChild(n, 2);
        return n;
    },
    box: function(parent, x, y, w, h, color) {
        var n = cc.LayerColor.create(color || NR_DRILL_C.box, w, h);
        n.setPosition(x, y);
        parent.addChild(n);
        return n;
    },
    // tâm (x, y); trả khung nền để đổi màu
    button: function(parent, x, y, w, h, s, cb, color, size) {
        var n = this.box(parent, x - w / 2, y - h / 2, w, h, color || NR_DRILL_C.btn);
        if (s) this.label(n, s, w / 2, h / 2, size || 18, null, w - 16);
        this.items.push({ node: n, w: w, h: h, cb: cb });
        return n;
    },
    head: function(parent, id, x, y, size) {
        try {
            var res = "#head_" + Config.hero[id].icon + ".jpg", n = cc.Sprite.create(res);
            if (!n || !n.width) return null;
            n.setPosition(x, y);
            n.setScale(size / n.width);
            parent.addChild(n, 1);
            return n;
        } catch (e) { return null; }
    }
};

// ---------------------------------------------------------------- câu hỏi
var NrDrillQuiz = {
    // các hiệu ứng có dấu của chiêu, kèm nhóm mục tiêu
    sig: function(id, i) {
        var c = NrDrill.skill(id, i), out = [];
        for (var k = 1; k <= 3; k++) { var e = NrDrill.val(c, "var_" + k + "_effect"); if (e) out.push((NrDrill.val(c, "var_" + k + "_base") < 0 ? "-" : "") + e); }
        return out.length ? out : ["x" + c.id];
    },
    // không bên nào chứa hết hiệu ứng của bên kia: hai đáp án không thể cùng đúng
    differ: function(a, b) {
        var n = 0;
        for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) n++;
        return n < a.length && n < b.length;
    },
    shuffle: function(a) { for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; },
    // "chiêu này làm gì?": 3 câu, nhiễu lấy từ tướng khác, cùng loại chủ động / nội tại
    what: function(id, i, pool) {
        var right = this.sig(id, i), ps = NrDrill.passive(id, i), opts = [{ s: NrDrill.text(id, i), ok: true, g: right }], n = 0;
        while (opts.length < 3 && n++ < 500) {
            var h = pool[Math.floor(Math.random() * pool.length)], j = Math.floor(Math.random() * 5);
            if (h === id || NrDrill.passive(h, j) !== ps) continue;
            var g = this.sig(h, j), good = true;
            for (var k = 0; good && k < opts.length; k++) good = this.differ(opts[k].g, g);
            if (good) opts.push({ s: NrDrill.text(h, j), g: g });
        }
        return opts.length < 3 ? null : { k: "what", id: id, i: i, opts: this.shuffle(opts) };
    },
    // "chiêu này của ai?": 4 tướng, ưu tiên tướng đang trên sân; tướng nhiễu không có chiêu nào tương tự
    who: function(id, i, stage, pool) {
        var g = this.sig(id, i), opts = [{ h: id, ok: true }], used = {}, cand = this.shuffle(stage.slice(0)).concat(this.shuffle(pool.slice(0)));
        used[id] = 1;
        for (var n = 0; n < cand.length && opts.length < 4; n++) {
            var h = cand[n], good = !used[h];
            for (var j = 0; good && j < 5; j++) good = this.differ(this.sig(h, j), g);
            if (good) { used[h] = 1; opts.push({ h: h }); }
        }
        return opts.length < 4 ? null : { k: "who", id: id, i: i, opts: this.shuffle(opts) };
    },
    // chiêu đem hỏi: khác nhau trong một tướng
    pick: function(id, n, show) {
        var a = [];
        for (var i = 0; i < 5; i++) if (!show || NrDrill.canShow(id, i)) a.push(i);
        return this.shuffle(a).slice(0, n);
    },
    // tướng mới: 1 câu "làm gì" sau khi xem chiêu + 1 câu "của ai"; tướng ôn: 1 câu bất kỳ
    build: function(d) {
        var stage = d.learn.concat(d.review), a = [], b = [], i, q;
        for (i = 0; i < d.learn.length; i++) {
            var id = d.learn[i], s = this.pick(id, 1, true)[0], rest = this.pick(id, 5);
            if ((q = this.what(id, s, d.ids))) a.push(q);
            for (var k = 0; k < rest.length; k++) if (rest[k] !== s && (q = this.who(id, rest[k], stage, d.ids))) { b.push(q); break; }
        }
        for (i = 0; i < d.review.length; i++) {
            var rid = d.review[i];
            q = Math.random() < 0.5 ? this.what(rid, this.pick(rid, 1, true)[0], d.ids) : this.who(rid, this.pick(rid, 1)[0], stage, d.ids);
            if (!q) q = this.what(rid, this.pick(rid, 1, true)[0], d.ids);
            if (q) b.push(q);
        }
        return this.shuffle(a).concat(this.shuffle(b));
    }
};

// ---------------------------------------------------------------- sân tập: bảng dưới màn hình trận
var NrDrillStage = cc.Layer.extend({
    ctor: function(fight, bm) {
        this._super();
        var d = bm.nrDrill.d;
        this.bm = bm;
        this.d = d;
        this.pad = new NrDrillPad(this);
        this.miss = {};        // tướng trả lời sai trong bài này
        this.steps = [];
        for (var i = 0; i < d.learn.length; i++) for (var k = 0; k < 5; k++) this.steps.push({ k: "see", id: d.learn[i], i: k });
        this.nSee = this.steps.length;
        this.quiz = d.watch ? [] : NrDrillQuiz.build(d);
        this.steps = this.steps.concat(this.quiz);
        this.at = -1;
        if (fight.fightHudPanel) fight.fightHudPanel.setVisible(false);
        BattleManager.shared().setSpeed(1);
        EventDispatcher.shared().addListener(BattleEvent.onCast, function(key, tp, unit, act) { NrDrill.onCast(bm, unit, act); }, this);
        this.schedule(function() { NrDrill.tick(bm); }, 0);
        this.next();
    },
    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    },
    // khung dưới: rộng vừa màn, chừa tai thỏ
    frame: function(head, sub) {
        if (this.root) this.root.removeFromParent(true);
        this.pad.clear();
        var W = Math.min(1180, WINSIZE.width - 168), r = this.root = new cc.Node();
        this.W = W;
        this.H = 236;
        r.setPosition((WINSIZE.width - W) / 2, 8);
        this.addChild(r);
        this.pad.box(r, 0, 0, W, this.H);
        this.pad.label(r, head, W / 2, this.H - 22, 21, NR_DRILL_C.gold);
        if (sub) this.pad.label(r, sub, W / 2, this.H - 48, 15, NR_DRILL_C.dim);
        return r;
    },
    cast: function(s) { return NrDrill.cast(this.bm, s.id, s.i); },
    next: function() {
        var s = this.steps[++this.at];
        if (!s) return this.finish();
        if (s.k === "see") this.drawSee(s); else this.drawAsk(s);
    },
    drawSee: function(s) {
        var self = this, shown = this.cast(s), W, r;
        r = this.frame(NrDrill.name(s.id) + "  ·  " + NrDrill.skill(s.id, s.i).name, NR_T("Bước 1: Xem") + "  " + (this.at + 1) + "/" + this.nSee);
        W = this.W;
        this.pad.label(r, NrDrill.text(s.id, s.i), W / 2, 132, 24, null, W - 80);
        if (!shown) this.pad.label(r, NrDrill.passive(s.id, s.i) ? NR_T("Nội tại: luôn có tác dụng, không cần tung") : NR_T("Chiêu này chỉ ra trong trận thật"), W / 2, 84, 15, NR_DRILL_C.dim);
        if (this.at > 0) this.pad.button(r, 90, 34, 140, 46, NR_T("Lùi"), function() { self.at -= 2; self.next(); });
        if (shown) this.pad.button(r, W / 2, 34, 200, 46, NR_T("Xem lại"), function() { self.cast(s); });
        this.pad.button(r, W - 130, 34, 220, 46, NR_T("Tiếp"), function() { self.next(); }, NR_DRILL_C.go);
        if (this.at < this.nSee - 1) this.pad.button(r, W - 330, 34, 150, 46, this.d.watch ? NR_T("Thoát") : NR_T("Bỏ qua Xem"), function() {
            if (self.d.watch) return self.finish();
            self.at = self.nSee - 1;
            self.next();
        }, null, 16);
    },
    drawAsk: function(s) {
        var self = this, i, r, W, left = this.steps.length - this.at, sk = NrDrill.skill(s.id, s.i).name;
        if (s.k === "what") {
            this.cast(s);
            r = this.frame(NrDrill.name(s.id) + NR_T(" vừa tung ") + sk + NR_T(". Chiêu này làm gì?"), NR_T("Bước 2: Đoán") + "  " + NR_T("còn ") + left + NR_T(" câu"));
        } else {
            this.bm.nrDrill.want = null;
            r = this.frame(NR_T("Ai có chiêu: ") + NrDrill.text(s.id, s.i) + "?", NR_T("Bước 2: Đoán") + "  " + NR_T("còn ") + left + NR_T(" câu"));
        }
        W = this.W;
        s.btn = [];
        if (s.k === "what") for (i = 0; i < 3; i++) this.option(r, s, i, W / 2, 152 - i * 56, W - 60, 50, s.opts[i].s);
        else for (i = 0; i < 4; i++) {
            var w = (W - 60) / 4 - 10;
            this.option(r, s, i, 30 + (w + 13.3) * i + w / 2, 96, w, 160, "");
            this.pad.head(s.btn[i], s.opts[i].h, w / 2, 92, 96);
            this.pad.label(s.btn[i], NrDrill.name(s.opts[i].h), w / 2, 22, 18, null, w - 10);
        }
    },
    option: function(r, s, i, x, y, w, h, text) {
        var self = this;
        s.btn[i] = this.pad.button(r, x, y, w, h, text, function() { self.answer(s, i); }, null, 18);
    },
    answer: function(s, i) {
        var self = this, ok = !!s.opts[i].ok, r, W;
        if (!ok) {
            this.miss[s.id] = 1;
            // hỏi lại ở cuối, đổi thứ tự đáp án
            this.steps.push({ k: s.k, id: s.id, i: s.i, opts: NrDrillQuiz.shuffle(s.opts.slice(0)) });
        }
        this.cast(s);
        r = this.frame(ok ? NR_T("Đúng") : NR_T("Chưa đúng, lát nữa hỏi lại"), NrDrill.name(s.id) + "  ·  " + NrDrill.skill(s.id, s.i).name);
        W = this.W;
        var bar = this.pad.box(r, 0, this.H - 4, W, 4, ok ? NR_DRILL_C.ok : NR_DRILL_C.bad);
        this.pad.label(r, NrDrill.text(s.id, s.i), W / 2, 138, 23, null, W - 80);
        if (!ok) this.pad.label(r, NR_T("Bạn chọn: ") + (s.k === "who" ? NrDrill.name(s.opts[i].h) : s.opts[i].s), W / 2, 84, 16, NR_DRILL_C.dim, W - 80);
        if (NrDrill.canShow(s.id, s.i)) this.pad.button(r, W / 2, 34, 200, 46, NR_T("Xem lại"), function() { self.cast(s); });
        this.pad.button(r, W - 130, 34, 220, 46, NR_T("Tiếp"), function() { self.next(); }, NR_DRILL_C.go);
    },
    finish: function() {
        var self = this, d = this.d, res = {}, i;
        this.bm.nrDrill.want = null;
        if (d.watch) return this.leave();
        for (i = 0; i < this.quiz.length; i++) res[this.quiz[i].id] = this.miss[this.quiz[i].id] ? 0 : 1;
        this.frame(NR_T("Đang lưu…"));
        NrDrill.call(this, "SkillDrillAnswers", [JSON.stringify(res)], function() { NrDrill.sit = d.sit; self.leave(); }, function(m) {
            var r = self.frame(m);
            self.pad.button(r, self.W / 2, 90, 240, 50, NR_T("Thử lại"), function() { self.finish(); }, NR_DRILL_C.go);
        });
    },
    leave: function() {
        this.frame(NR_T("Đang về…"));
        NrDrill.goMain();
        try { BattleManager.shared().quit(); } catch (e) { cc.log("drill quit: " + e); }
    }
});

// màn tình huống: vẽ trong r, cao top
function NrDrillSit(owner, r, pad, W, top, sit) {
    var i, w = (W - 60) / 4 - 10, h = 112;
    pad.label(r, sit.ask, W / 2, top - 26, 18, null, W - 60);
    var foes = [], mates = [];
    for (i = 0; i < sit.foes.length; i++) foes.push(NrDrill.name(sit.foes[i]));
    for (i = 0; i < sit.mates.length; i++) mates.push(NrDrill.name(sit.mates[i]));
    pad.label(r, NR_T("Địch: ") + foes.join(", ") + NR_T("   |   Đã có: ") + mates.join(", "), W / 2, top - 62, 15, NR_DRILL_C.dim, W - 40);
    for (i = 0; i < sit.opts.length; i++) (function(id, k) {
        var b = pad.button(r, 30 + (w + 13.3) * k + w / 2, h / 2 + 8, w, h, "", function() {
            if (owner._nrBusy) return;
            b.setColor(NR_DRILL_C.go);
            var wait = pad.label(r, NR_T("Đang tính trận…"), W / 2, -40, 17, NR_DRILL_C.gold);
            NrDrill.call(owner, "SkillDrillFight", [sit.id, id], function(f) {
                NrDrill.last = f;
                NrDrill._back = true;
                try { MAINSCENE.currentViewStatus = null; } catch (e) { /* màn chính tự đặt lại */ }
                if (f.fight_data) NR_PlayReplay(f.fight_data, f); else NR_LocalBattle(f);
            }, function(m) { b.setColor(NR_DRILL_C.btn); wait.removeFromParent(true); NumUnit.prompts(m); });
        });
        pad.head(b, id, w / 2, 68, 72);
        pad.label(b, NrDrill.name(id), w / 2, 16, 17, null, w - 10);
    })(sit.opts[i], i);
}

// ---------------------------------------------------------------- màn chính của Luyện Skill
var NrDrillView = cc.Layer.extend({
    ctor: function() {
        this._super();
        this.pad = new NrDrillPad(this, true);
        this.frame(NR_T("LUYỆN SKILL"));
        var f = NrDrill.last;
        NrDrill.last = null;
        var t = NrDrill.sit;
        NrDrill.sit = null;
        if (f) this.drawResult(f); else if (t) this.drawSit(t); else this.load();
    },
    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    },
    frame: function(title) {
        var self = this, H = WINSIZE.height;
        if (this.root) this.root.removeFromParent(true);
        this.pad.clear();
        var r = this.root = cc.LayerColor.create(NR_DRILL_C.bg, WINSIZE.width, H);
        this.addChild(r);
        var W = this.W = Math.min(1200, WINSIZE.width - 168), c = this.body = new cc.Node();
        c.setPosition((WINSIZE.width - W) / 2, 0);
        r.addChild(c);
        this.pad.label(c, title, W / 2, H - 36, 28, NR_DRILL_C.gold);
        this.pad.button(c, W - 60, H - 36, 120, 42, NR_T("Đóng"), function() { self.removeFromParent(true); });
        return c;
    },
    message: function(s, again) {
        var c = this.frame(NR_T("LUYỆN SKILL"));
        this.pad.label(c, s, this.W / 2, 340, 20);
        if (again) this.pad.button(c, this.W / 2, 270, 200, 48, NR_T("Thử lại"), again, NR_DRILL_C.go);
    },
    load: function() {
        var self = this;
        NrDrill.call(this, "SkillDrillInfo", [], function(d) { self.drawHome(d); }, function(m) { self.message(m, function() { self.load(); }); });
    },
    start: function(id) {
        var self = this;
        NrDrill.call(this, "SkillDrillStart", id ? [id] : [], function(d) { NrDrill.runStage(d); }, function(m) { self.message(m, function() { self.load(); }); });
    },
    drawHome: function(d) {
        var self = this, c = this.frame(NR_T("LUYỆN SKILL")), W = this.W, H = WINSIZE.height, i, id;
        this.pad.label(c, NR_T("Đã thuộc ") + d.known + "/" + d.ids.length + NR_T("   ·   Tình huống đã thắng ") + d.won + "/" + d.sits + NR_T("   ·   Cần ôn hôm nay ") + d.due.length, W / 2, H - 72, 16, NR_DRILL_C.dim);
        // bài tiếp theo
        var top = H - 92, b = this.pad.box(c, 0, top - 112, W, 112), next = d.next.learn.length ? d.next.learn : d.next.review;
        this.pad.label(b, d.next.learn.length ? NR_T("Bài mới") : NR_T("Bài ôn"), 60, 56, 20, NR_DRILL_C.gold);
        for (i = 0; i < next.length; i++) {
            this.pad.head(b, next[i], 170 + i * 118, 66, 70);
            this.pad.label(b, NrDrill.name(next[i]), 170 + i * 118, 16, 14, null, 116);
        }
        if (d.next.learn.length && d.next.review.length) this.pad.label(b, NR_T("Ôn thêm: ") + NrDrill.name(d.next.review[0]) + (d.next.review[1] ? ", " + NrDrill.name(d.next.review[1]) : ""), 620, 56, 15, NR_DRILL_C.dim, 220);
        this.pad.button(b, W - 125, 56, 210, 64, NR_T("BẮT ĐẦU"), function() { self.start(); }, NR_DRILL_C.go, 24);
        // 55 tướng: 11 cột x 5 hàng
        this.pad.label(c, NR_T("Chạm một tướng để xem riêng 5 chiêu.  Khung xanh: đã thuộc.  Khung vàng: đã học, cần ôn lại."), W / 2, top - 130, 14, NR_DRILL_C.dim);
        var cw = W / 11, ch = (top - 146) / 5;
        for (i = 0; i < d.ids.length; i++) (function(hid, k) {
            var lv = d.lv[hid] || 0, x = (k % 11 + 0.5) * cw, y = top - 146 - (Math.floor(k / 11) + 0.5) * ch;
            var cell = self.pad.button(c, x, y, cw - 8, ch - 6, "", function() { self.start(hid); }, lv >= 2 ? NR_DRILL_C.ok : d.lv[hid] !== undefined ? cc.color(150, 112, 30, 255) : NR_DRILL_C.off);
            self.pad.head(cell, hid, (cw - 8) / 2, ch / 2 + 6, ch - 30);
            self.pad.label(cell, NrDrill.name(hid), (cw - 8) / 2, 9, 11);
        })(d.ids[i], i);
    },
    drawSit: function(sit) {
        var c = this.frame(NR_T("Bước 3: Dùng")), r = new cc.Node();
        r.setPosition(0, 200);
        c.addChild(r);
        NrDrillSit(this, r, this.pad, this.W, 230, sit);
    },
    // sau trận bước 3
    drawResult: function(f) {
        var self = this, right = f.pick === f.answer, win = !!f.isWin, i;
        var c = this.frame(win ? NR_T("THẮNG") : NR_T("THUA")), W = this.W, H = WINSIZE.height;
        this.pad.label(c, f.sit.ask, W / 2, H - 92, 18, NR_DRILL_C.dim, W - 80);
        this.pad.label(c, right ? NR_T("Bạn chọn đúng: ") + NrDrill.name(f.answer) : NR_T("Bạn chọn ") + NrDrill.name(f.pick) + NR_T(". Người hợp nhất là ") + NrDrill.name(f.answer), W / 2, H - 140, 23, right ? cc.color(130, 220, 150) : NR_DRILL_C.gold, W - 60);
        this.pad.label(c, f.why, W / 2, H - 186, 19, null, W - 80);
        var h = 60, y = H - 260;
        for (i = 0; i < f.sit.opts.length; i++) {
            var id = f.sit.opts[i], b = this.pad.box(c, 0, y - i * (h + 8) - h / 2, W, h, id === f.answer ? NR_DRILL_C.ok : id === f.pick ? NR_DRILL_C.bad : NR_DRILL_C.box);
            this.pad.head(b, id, 40, h / 2, h - 8);
            this.pad.label(b, NrDrill.name(id), 160, h / 2, 18, null, 170);
            this.pad.label(b, f.notes[id], 260 + (W - 280) / 2, h / 2, 16, null, W - 290, cc.TEXT_ALIGNMENT_LEFT);
        }
        this.pad.button(c, W / 2 - 230, 44, 260, 52, right ? NR_T("Xem thử tướng khác") : NR_T("Chọn lại"), function() {
            self.drawSit(f.sit);
        });
        this.pad.button(c, W / 2 + 230, 44, 260, 52, NR_T("Về danh sách bài"), function() { self.load(); }, NR_DRILL_C.go);
    }
});
