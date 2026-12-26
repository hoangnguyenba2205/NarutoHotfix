// Luyện Skill (nút LUYỆN SKILL ở màn chọn chế độ đấu trường). Một bài gồm 3 bước:
//   1. Xem: từng chiêu của 3 tướng, tung vào 4 người rơm địch (nâu), bên cạnh 4 người rơm đồng đội (xanh).  2. Đoán: hỏi tác dụng chiêu / chiêu này của ai, sai thì hỏi lại cuối lượt.
//   3. Dùng: chọn 1 trong 4 tướng cho một tình huống, server mô phỏng trận, client phát lại rồi giải thích.
// Server: server/features/skill_drill.js. Câu mô tả chiêu: NrDrillText.js. Bước 1-2 chạy trong FightScene thật (bm.nrDrill).
// Nạp sau mọi file trận nên bọc thẳng vào prototype có sẵn, không sửa file trận. ES5.

var NrDrill = {
    _back: false,     // về MainScene thì mở lại màn luyện
    last: null,       // kết quả trận bước 3 chờ hiện
    sit: null,        // tình huống bước 3 chờ hiện (chọn ở màn chính: mô phỏng trận dùng chung BattleManager nên không chạy được trong sân tập)
    // ---- phẩm đang xem (17: max). NR_DRILL_RANK[id]: các phẩm làm đổi chiêu của tướng, thấp tới cao; từ phẩm cuối trở lên coi như max
    q: 17,
    rankAt: function(id) { for (var l = NR_DRILL_RANK[id], k = l.length - 1; k > 0 && l[k].q > this.q; k--) { /* tìm mốc gần nhất */ } return k; },
    isTop: function(id) { return this.rankAt(id) === NR_DRILL_RANK[id].length - 1; },
    locked: function(id, i) { return i >= 5 ? NR_DRILL_TEXT[id][i].q > this.q : i >= 0 && NR_DRILL_RANK[id][this.rankAt(id)].s[i] < 0; },
    rankName: function(id) { var q = NR_DRILL_RANK[id][this.rankAt(id)].q; return q < 12 ? this.rank(q) : this.gate(q === 12 ? 0 : q); },
    data: function(id, i) {
        var top = NR_DRILL_TEXT[id][i], row, low, o = {}, k;
        if (i >= 5 || this.isTop(id)) return top;
        row = NR_DRILL_RANK[id][this.rankAt(id)];
        low = NR_DRILL_LOW[Math.abs(row.s[i])];
        if (!low && !(row.w && row.w[i])) return top;
        for (k in low || top) o[k] = (low || top)[k];
        if (row.w && row.w[i]) o.w = row.w[i];
        o.q = top.q;
        o.u = top.u;
        return o;
    },
    text: function(id, i) { return this.data(id, i).s; },
    count: function(id) { return NR_DRILL_TEXT[id].length; },      // 5 chiêu, thêm 2 nội tại nếu có
    label: function(i) { return i < 5 ? NR_T("Chiêu ") + (i + 1) : NR_T("Nội tại ") + (i - 4); },
    kind: function(id, i) { return this.passive(id, i) ? NR_T("Bị động") : i === 0 ? NR_T("Nộ") : NR_T("Chủ động"); },
    name: function(id) { var h = Config.hero[id]; return h && h.name ? String(h.name) : "Ninja " + id; },
    // cấu hình chiêu thứ i: 0..4 bản thức tỉnh nếu có, 5..6 nội tại. SWAP: engine đổi sang bản khác khi tướng đã thức tỉnh
    SWAP: { 20624: 20626, 20643: 20647 },
    skill: function(id, i) {
        var h = Config.hero[id], sw = i < 5 && this.SWAP[h["skill_id_" + (i + 1)]];
        if (i >= 5) return Config.skill[h["skill_id_" + (i + 6)]];
        if (!this.isTop(id)) return Config.skill[Math.abs(NR_DRILL_RANK[id][this.rankAt(id)].s[i])];
        if (sw && !Config.skill[h["skill_id_" + (i + 6)]]) return Config.skill[sw];
        return Config.skill[h["skill_id_" + (i + 6)]] || Config.skill[h["skill_id_" + (i + 1)]];
    },
    val: function(cfg, k) { return Number(cfg.getValByKey(k)) || 0; },
    passive: function(id, i) { return this.val(this.skill(id, i), "type") === SKILLTYPE_PASSIVE; },
    // Chiêu không thể trình diễn trước mộc nhân: hồi sinh địch đã chết, chiêu chỉ nổ khi tự chết, nội tại
    canShow: function(id, i) { var c = this.skill(id, i); return !this.locked(id, i) && !this.passive(id, i) && [30114, 30474, 20114, 20474].indexOf(c.id) < 0; },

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
        cc.director.getRunningScene().addChild(v, 1000);
        return v;
    },
    goMain: function() {
        this._back = true;
        Loading.loadRes(res_main, function() { cc.director.runScene(new MainScene()); });
    },

    RES: ["res/skill.plist", "res/skill.png", "res/skill_ex.plist", "res/skill_ex.png"],      // icon chiêu, màn trận không nạp sẵn
    // Sát thương một chiêu theo chỉ số công, chưa trừ thủ. Nhiều loại thì cộng lại.
    damage: function(id, i, st) {
        return this.sum(this.data(id, i).d, st);
    },
    sum: function(d, st) {
        var n = 0;
        for (var k = 0; k < d.length; k++) n += (d[k][0] === "v" ? st.atk : st.mp) * d[k][1] + d[k][2];
        return Math.round(n);
    },
    // chỉ số công: tướng của người chơi nếu đã có, không thì tướng max trong sân tập
    stats: function(bm, id) {
        if (this.isTop(id)) try {
            for (var k in gamePlayer.getHeros) {
                var h = gamePlayer.getHeros[k];
                if (!h || h.id != id || h.status != Hero.HERO_HAD) continue;
                var u = (h.link || h).getUnzipObj(), a = Number(u.physicDmg), m = Number(u.magicDmg);
                if (a > 0 && m > 0) return { atk: a, mp: m, own: true };
            }
        } catch (e) { cc.log("drill stats: " + e); }
        var b = bm && this.unitOf(bm, id);
        return b ? b.nrStat : null;
    },
    num: function(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); },
    pct: function(v) { return String(Math.round(v * 1000) / 10).replace(".", ",") + "%"; },
    // tên phẩm 1..12, chữ theo dòng "Bậc cần: ..." ở màn kỹ năng của game. Không dùng Hero.QUALITY_NAME: nó dựng lúc LANSTR chưa nạp nên toàn undefined
    RANK: ["Genin", "Chunin", "Chunin+1", "Jounin", "Jounin+1", "Jounin+2", "Kage", "Kage+1", "Kage+2", "Kage+3", "Lục Đạo", "Lục Đạo+1"],
    rank: function(q) { return NR_T(this.RANK[q - 1]); },
    // tên mốc mở thêm: 13-14 Thức tỉnh, 15-17 Vượt qua, 0 lúc thức tỉnh; own: phẩm mở chiêu, trùng thì có ngay từ đầu
    gate: function(q, own) {
        if (!q) return NR_T("Thức tỉnh");
        if (q > 12) return q < 15 ? NR_T("Thức tỉnh +") + (q - 12) : NR_T("Vượt qua +") + (q - 14);
        return q === own ? NR_T("Kèm theo") : NR_T("Từ ") + this.rank(q);
    },
    // các dòng mô tả đầy đủ: [[nhãn, nội dung, màu]]
    rows: function(id, i, st) { return this.rowsOf(this.data(id, i), st, this.passive(id, i)); },
    rowsOf: function(t, st, passive) {
        var out = [[NR_T("Ra chiêu"), t.w]], a = [], k, d;
        if (t.z) out.push([NR_T("Phạm vi"), t.z, null, true]);
        for (k = 0; k < t.d.length; k++) {
            d = t.d[k];
            a.push(this.pct(d[1]) + (d[0] === "v" ? NR_T(" công vật lý") : NR_T(" công chakra")) + (d[2] >= 5 ? " + " + this.num(d[2]) : "") + (d[4] ? NR_T(" rải đều trong ") + String(d[4]).replace(".", ",") + NR_T(" giây") : ""));
        }
        if (a.length) {
            var hit = t.d[0][3], s = a.join(NR_T(" và ")) + (t.r ? NR_T(" mỗi lượt") : "");
            if (st) s += NR_T(", khoảng ") + this.num(this.sum(t.d, st));
            if (hit > 1) s += NR_T(", chia ") + hit + NR_T(" đòn");
            out.push([NR_T("Sát thương"), s, t.k === "v" ? "phy" : t.k === "c" ? "mag" : "mix"]);
        } else if (!passive && !t.k && t.z) out.push([NR_T("Sát thương"), NR_T("không gây sát thương")]);
        for (k = 0; k < t.l.length; k++) { var p = t.l[k].indexOf(": "); out.push([t.l[k].slice(0, p), t.l[k].slice(p + 2)]); }
        for (k = 0; t.u && k < t.u.length; k++) out.push([this.gate(t.u[k][0], t.q), t.u[k][1], (t.u[k][0] || 12) > this.q ? "off" : "up"]);     // off: phẩm đang xem chưa tới mốc này
        for (k = 0; k < out.length; k++) out[k][1] = out[k][1].charAt(0).toUpperCase() + out[k][1].slice(1);
        return out;
    },

    // ---- vào sân tập: d là trả lời của SkillDrillStart. Trên sân luôn là 1 tướng đang xem + 4 người rơm đồng đội, đổi tướng ở swap()
    // toạ độ sân rộng 1920, màn hình thấy khoảng giữa (hẹp nhất 392..1528); người rơm địch đứng 1053..1333
    HOME: [[770, 112], [660, 75], [585, 150], [510, 75], [435, 150]],
    MATE: "19991",                       // hình người rơm đồng đội (offline/hun/drill), người rơm địch là 19990
    MATE_HP: [0.35, 0.5, 0.65, 0.8],     // máu lúc tung chiêu, để thấy chiêu hồi máu và chiêu chọn người yếu máu nhất
    hero: function(rec) {
        var h = new Hero(Config.hero[rec.hero_id]);
        h.initUpdate(rec);
        h.status = Hero.HERO_HAD;
        return h;
    },
    unit: function(rec, uid) {
        var h = this.hero(rec), u = new BattleUnit(h, h.maxhp, 0);
        u.id = uid;
        u.nrStat = { atk: Number(u.physicDmg) || 0, mp: Number(u.magicDmg) || 0 };
        return u;
    },
    startStage: function(d) {
        var bm = new BattleModle(), recs = JSON.parse(d.heros), uid = 0, i, heroes = [], mates = [], mu;
        for (i = 0; i < recs.length; i++) heroes.push(this.unit(recs[i], ++uid));
        for (i = 0; i < 8; i++) {
            mu = NrDummy.createUnit();
            if (!mu) break;
            mu.id = ++uid;
            if (i < 4) { bm.defenceGroup.push(mu); continue; }
            mu.nrDummy = mu.hero.nrDummy = false;
            mu.hero.nrMate = true;
            mu.isMonster = false;
            mates.push(mu);
        }
        bm.attackGroup = [heroes[0]].concat(mates);
        bm.attackGroupBackup = bm.attackGroup.slice(0);
        bm.defenceGroupBackup = bm.defenceGroup.slice(0);
        bm.nrDummy = true;      // không giới hạn thời gian, mộc nhân đứng gần
        bm.nrDrill = { d: d, want: null, heroes: heroes, mates: mates, on: heroes[0], next: heroes[0], idle: 0, uid: uid, low: d.low ? JSON.parse(d.low) : {}, lowUnit: {} };
        this.mateHp(bm);
        bm.chapterid = 0;
        bm.alldrop = [];
        collectBattleModel(bm);
        return bm;
    },
    runStage: function(d) {
        var bm = this.startStage(d), bg = "res/background/bg_1001.jpg", st = bm.nrDrill, all = [], i;
        if (st.mates.length < 4) { NumUnit.prompts(NR_T("Không mở được sân tập")); return; }
        if (typeof NrHeroFrames !== "undefined" && NrHeroFrames.LIST.indexOf("head_" + this.MATE) < 0) NrHeroFrames.LIST.push("head_" + this.MATE);
        // nạp trước hình của mọi tướng trong bài, cả hiệu ứng của nội tại chưa chọn
        for (i = 0; i < st.heroes.length; i++) all.push({ hero: this.withTalents(st.heroes[i].hero) });
        // xem ở phẩm thấp: hình chưa thức tỉnh và chiêu bản thường (phẩm 7 chưa thức tỉnh, phẩm 12 vừa thức tỉnh là đủ mọi mã)
        for (i in st.low) st.low[i].forEach(function(rec) { if (rec.quality === 7 || rec.quality === 12) all.push({ hero: NrDrill.hero(rec) }); });
        Loading.loadRes(NumUnit.prepareLoadingRes([{ attackGroup: all.concat(st.mates), defenceGroup: bm.defenceGroup }]).concat(res_fight).concat(this.RES).concat([bg]), function() {
            NumUnit.nrEnsureFrame("#head_" + NrDrill.MATE + ".jpg");
            var fs = new FightScene();
            fs.setBattleData([bg], [bm], null, false, false, undefined, Math.floor(Math.random() * 1e9));
            cc.director.runScene(fs);
        });
    },
    talent: function(id) { var k = new Skill(Config.skill[id]); k.setLevel(this.val(k.config, "max_level") || 1); k.status = 0; return k; },
    withTalents: function(hero) {
        var h = Object.create(hero), list = hero.getSkills().slice(0), c = hero.config;
        for (var i = 11; i <= 12; i++) if (c["skill_id_" + i] && Config.skill[c["skill_id_" + i]]) list.push(this.talent(c["skill_id_" + i]));
        h.getSkills = function() { return list; };
        if (hero.hasOwnProperty("skin")) h.skin = hero.skin;      // Hero.nrSkinOf phân biệt "đang mặc mặc định" bằng thuộc tính riêng
        return h;
    },
    mateHp: function(bm) {
        var st = bm.nrDrill, max = st.on.getMaxHp();
        for (var i = 0; i < st.mates.length; i++) {
            st.mates[i].hero.maxhp = max;
            st.mates[i].setMaxHp(max);
            st.mates[i].setHp(Math.floor(max * this.MATE_HP[i]));
        }
        st.on.setHp(Math.floor(max * 0.6));
    },
    character: function(u) { try { return FightDataManager.instance().getCharacterById(u.id) || null; } catch (e) { return null; } },
    // stay: tướng đang đánh đứng nguyên chỗ
    place: function(bm, stay) {
        var st = bm.nrDrill, team = [st.on].concat(st.mates), i, c;
        for (i = stay ? 1 : 0; i < team.length; i++) team[i].setCurPosition(cc.p(this.HOME[i][0], this.HOME[i][1]));
        if (!st.foe) { st.foe = []; for (i = 0; i < bm.defenceGroupBackup.length; i++) { c = bm.defenceGroupBackup[i].getCurPosition(); st.foe.push([c.x, c.y]); } }
        for (i = 0; i < st.foe.length; i++) bm.defenceGroupBackup[i].setCurPosition(cc.p(st.foe[i][0], st.foe[i][1]));
        // hình người rơm quay mặt sang trái, đồng đội thì quay sang phải
        for (i = 0; i < st.mates.length; i++) if ((c = this.character(st.mates[i])) && c.armature) c.armature.setScaleX(-1);
        try { FightDataManager.instance().reorderCharactersByAltitude(); } catch (e) { cc.log("drill order: " + e); }
    },
    // đổi tướng đang đứng trên sân: bỏ mọi hiệu ứng của tướng cũ, cất hình tướng cũ, đưa tướng mới vào chỗ
    swap: function(bm, u) {
        var st = bm.nrDrill, old = st.on, rest = st.mates.concat(bm.defenceGroupBackup), i, c;
        for (i = bm.attackGroup.length - 1; i >= 0; i--) if (bm.attackGroup[i].calledUnit) {
            c = bm.attackGroup.splice(i, 1)[0];
            EventDispatcher.shared().dispatchEvent(BattleEvent.killCalledUnit, c);
        }
        rest.push(old, u);
        for (i = 0; i < rest.length; i++) {
            rest[i].reset(true);
            if (!(c = this.character(rest[i]))) continue;
            c.clearBuffEffect();
            c.setColor(cc.color(255, 255, 255));
            if (c.armature) c.armature.setVisible(true);
            c.setVisible(rest[i] !== old || old === u);
        }
        st.on = u;
        st.redo = false;
        bm.attackGroup = [u].concat(st.mates);
        bm.attackGroupBackup = bm.attackGroup.slice(0);
        for (i = 0; i < bm.defenceGroupBackup.length; i++) { bm.defenceGroupBackup[i].setMaxHp(999999999); bm.defenceGroupBackup[i].setHp(999999999); }
        this.mateHp(bm);
        this.place(bm);
        if (!this.character(u)) try { FightDataManager.instance().createPlayer([u]); this.place(bm); } catch (e) { cc.log("drill swap: " + e); }
        u.addTacticValue();
        u.addPassiveAction();
    },

    // tướng trên sân ở phẩm đang xem; bản phẩm thấp chỉ dựng khi cần
    unitOf: function(bm, id) {
        var st = bm.nrDrill, q = NR_DRILL_RANK[id][this.rankAt(id)].q, key = id + "/" + q, k;
        if (!this.isTop(id) && st.low[id]) {
            for (k = 0; !st.lowUnit[key] && k < st.low[id].length; k++) if (st.low[id][k].quality === q) st.lowUnit[key] = this.unit(st.low[id][k], ++st.uid);
            return st.lowUnit[key] || null;
        }
        for (var i = 0, l = bm.nrDrill.heroes; i < l.length; i++) if (l[i].hero.config.id == id) return l[i];
        return null;
    },
    // yêu cầu tung chiêu i của tướng id; BattleAI.getIdea (bọc bên dưới) và tick() lo phần còn lại
    // đòn đánh thường tướng đang mang (mã chiêu của nó dưới 20000)
    normal: function(u) {
        for (var i = 0, l = u.hero.getSkills(); i < l.length; i++) if (l[i].config.id < 20000 && this.val(l[i].config, "type") !== SKILLTYPE_PASSIVE) return l[i].config.id == 10500 && u.findSkillByConfigId(10502) ? 10502 : l[i].config.id;     // Raikage III: BattleAI đổi như vậy trong trận
        return u.hero.config.id;
    },
    // các kiểu của đòn đánh thường, cùng thứ tự với NR_DRILL_HIDE; trận thật bốc ngẫu nhiên (BattleAI.getTargets)
    FORMS: { 11000: [21008, 21009, 21010] },
    // i = -1: đòn đánh thường; form: kiểu thứ mấy nếu đòn thường có nhiều kiểu (Boruto)
    cast: function(bm, id, i, form) {
        bm.nrDrill.want = null;
        var u = this.unitOf(bm, id), cfg = i >= 0 && this.skill(id, i);
        if (!u) return false;
        bm.nrDrill.next = u;
        if (i < 0) {
            bm.nrDrill.want = { u: u, id: this.normal(u), form: NR_DRILL_HIDE[id] ? this.FORMS[id][form || 0] : 0, fresh: true };
            return true;
        }
        if (!this.canShow(id, i)) return false;
        bm.nrDrill.want = { u: u, id: cfg.id, ult: this.val(cfg, "type") === SKILLTYPE_DRIVING, fresh: true };
        return true;
    },
    wantSkill: function(w) {
        var sks = w.u.hero.getSkills();
        for (var i = 0; i < sks.length; i++) if (sks[i].config.id == w.id) return sks[i];
        // nội tại chưa chọn thì không có trong danh sách chiêu của tướng: dựng riêng ở cấp tối đa
        if (!w.sk && Config.skill[w.id]) w.sk = this.talent(w.id);
        return w.sk || null;
    },
    // mỗi khung hình trong sân tập: giữ mộc nhân đầy máu, không ai tự tung nộ ngoài người được gọi
    tick: function(bm) {
        var mgr = BattleManager.shared(), st = bm.nrDrill, w = st.want, on = st.on, i, u, c;
        if (!mgr.isBattleInRunning) return;
        if (!st.ready) { st.ready = true; this.place(bm); }
        for (i = 0; i < bm.defenceGroupBackup.length; i++) { u = bm.defenceGroupBackup[i]; u.setHp(u.getMaxHp()); }
        for (i = 0; i < st.mates.length; i++) {
            u = st.mates[i];
            if (u.getHp() < u.getMaxHp() * 0.2) u.setHp(Math.floor(u.getMaxHp() * this.MATE_HP[i]));
            u.setPower(0);
        }
        if (on.getHp() < on.getMaxHp() * 0.3) on.setHp(Math.floor(on.getMaxHp() * 0.6));
        if (!w || w.u !== on) on.setPower(0);
        // thanh máu đồng đội luôn hiện (engine chỉ hiện 1 giây sau khi bị đánh)
        if ((st.n = (st.n || 0) + 1) % 30 === 1) for (i = 0; i < st.mates.length; i++) if ((c = this.character(st.mates[i]))) c.updateHpBar();
        var busy = on.isCastingSkill > 0 || on.inSkillPowerStatus || on.inSkillGuildStatus;
        st.idle = busy ? 0 : st.idle + 1;
        if (busy) return;
        if (st.next !== on || st.redo) { if (st.idle > 30) this.swap(bm, st.next); return; }
        if (st.run && this.runTick(bm, on)) return;
        if (!w || w.cast) return;
        // lần tung nào cũng bắt đầu từ chỗ cũ: chiêu trước có thể đã kéo, đẩy người rơm dồn vào một điểm
        if (w.fresh) {
            if (st.idle <= 30) return;
            w.fresh = false;
            this.mateHp(bm);
            this.place(bm);
        }
        u = w.u;
        if (!w.ult) { u.roundCoolDown = 0; return; }
        // nộ (chiêu 1) đi đường castSkill như khi bấm avatar; chưa tới tầm thì getIdea cho đi bộ lại gần
        u.roundCoolDown = 3000;
        u.setPower(u.getMaxPower());
        if (!mgr.clientSkillCastList.length) mgr.clientSkillCastList.push({ unit_id: u.id });
    },
    // mộc nhân địch bị hỗn loạn: ra đòn y như ở chế độ Mộc Nhân, tức là đứng yên tại chỗ, quay về người gần nhất rồi ném ám khí.
    // Dùng thẳng hình, tốc độ bay, tiếng và số máu của đòn 15203 trong game; chỉ là hình, máu và vị trí trong trận không đổi
    THROW: 15203, THROW_EVERY: 3.1,
    brawl: function(bm, dt) {
        var st = bm.nrDrill, foes = bm.defenceGroupBackup, mgr = BattleManager.shared(), now = mgr.battleTime(), data = FightDataManager.instance(), on = this.character(st.on), i, u, c, b, to, fx, a, p, q;
        if (!mgr._isRunning) return;
        if (!st.brawl) st.brawl = [];
        for (i = 0; i < foes.length; i++) {
            u = foes[i];
            b = st.brawl[i];
            if (!(c = this.character(u))) continue;
            var mad = !!u.hasCharmBuffer() && !u.hasFaintBuff(now) && !(on && on.isReleasingSkill);
            if (!b) {
                if (!mad) continue;
                b = st.brawl[i] = { t: -0.12 * i, to: -1, face: c.scaleX };        // lệch nhịp nhau như lúc đánh thật
            }
            b.t += dt;
            if (b.t < 0) continue;
            fx = data.getSkillEffectInfo(this.THROW);
            if (b.to < 0) {
                if (!mad) { c.setScaleX(b.face); st.brawl[i] = null; continue; }
                if (st.run && st.run.paused || (b.to = this.nearest(foes, i)) < 0) { b.t = 0; continue; }        // đang pause thì không ném thêm
                p = u.getCurPosition();
                q = foes[b.to].getCurPosition();
                c.setScaleX(q.x >= p.x ? 1 : -1);
                b.fly = b.hit = false;
                b.land = fx.caster_next_time + Math.sqrt((q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y)) / fx.fly_speed;
            }
            to = foes[b.to];
            a = { target: to, skill: { config: { id: this.THROW }, effects: [{ physicDmg: 1 }] } };
            if (!b.fly && b.t >= fx.caster_next_time) {
                b.fly = true;
                SkillHelper.instance().playFlyEffect(fx, c, a);
            }
            if (!b.hit && b.t >= b.land) {
                b.hit = true;
                if (this.character(to)) data.onHurtHandler(null, now, to, a);
            }
            if (b.hit && (!mad || b.t >= this.THROW_EVERY)) { b.t = 0; b.to = -1; }
        }
    },
    nearest: function(foes, i) {
        var p = foes[i].getCurPosition(), best = -1, to = -1, j, q, d;
        for (j = 0; j < foes.length; j++) if (j !== i) {
            q = foes[j].getCurPosition();
            d = (q.x - p.x) * (q.x - p.x) + (q.y - p.y) * (q.y - p.y);
            if (to < 0 || d < best) { best = d; to = j; }
        }
        return to;
    },
    // ---- Đánh thử: tướng tự ra đòn theo đúng thứ tự engine chọn. Đang pause: ra xong một lượt, tới lúc được đánh tiếp thì cả trận dừng
    // (BattleManager.update bọc bên dưới) chờ bấm skip; auto (play, mặc định): không dừng, đánh liên tục đúng nhịp trận thật.
    // run: { list: [{ turn, id }], view, wait: đang chờ đọc, paused, go: đã bấm đi tiếp, ult: lượt tới tung nộ, auto, dirty: cần vẽ lại,
    // spent: vừa tung nộ xong, đánh thêm một lượt mới đầy lại; peek: đang mở bảng đọc nội tại (trận đứng chờ),
    // play: ô lượt cũ vừa chạm, replay / back: đang diễn lại chiêu của ô đó, xong thì trả số lượt và hồi chiêu như trước, không tính thành lượt mới }
    setTalent: function(u, sid) {
        var c = u.hero.config, l = u.hero.getSkills();
        for (var i = l.length - 1; i >= 0; i--) if (l[i].config.id == c.skill_id_11 || l[i].config.id == c.skill_id_12) l.splice(i, 1);
        if (sid) l.push(this.talent(sid));
    },
    // nội tại người chơi đang dùng (1, 2), chưa có tướng hoặc chưa chọn thì 1; 0: tướng không có nội tại
    ownTalent: function(id) {
        var c = Config.hero[id];
        if (this.count(id) < 6 || this.locked(id, 5)) return 0;
        for (var k in gamePlayer.getHeros) {
            var h = gamePlayer.getHeros[k], s;
            if (h && h.id == id && h.status == Hero.HERO_HAD && (s = (h.link || h).getSelTfSkill && (h.link || h).getSelTfSkill())) return s.config.id == c.skill_id_12 ? 2 : 1;
        }
        return 1;
    },
    startRun: function(bm, id, talent) {
        var st = bm.nrDrill, u = this.unitOf(bm, id);
        if (!u) return null;
        st.want = null;
        st.next = u;
        st.redo = true;         // đứng lại chỗ cũ, tính lại từ lượt 1
        this.setTalent(u, talent ? u.hero.config["skill_id_" + (10 + talent)] : 0);
        return st.run = { u: u, id: id, talent: talent, list: [], view: -1, wait: false, paused: false, go: false, ult: false, spent: false, peek: false, pick: talent, play: -1, replay: false, back: null, auto: st.run ? st.run.auto : true };
    },
    stopRun: function(bm) {
        var st = bm.nrDrill;
        if (!st.run) return;
        this.setTalent(st.run.u, 0);
        st.run = st.want = null;
        st.redo = true;
    },
    // gọi mỗi khung hình lúc tướng rảnh tay. true: chưa làm gì thêm
    runTick: function(bm, on) {
        var st = bm.nrDrill, r = st.run;
        if (!r.wait) {
            if (r.ult && !st.want) st.want = { u: on, id: this.skill(r.id, 0).id, ult: true, fresh: false };
            return !r.ult;
        }
        if (r.replay) return false;
        if (r.back) {
            on._round = r.back.round;
            on.hero.getSkills().forEach(function(k, i) { k.cooldown = r.back.cd[i]; });
            // chiêu triệu hồi diễn lại thì chỉ giữ người gọi sau
            var seen = {}, i, c;
            for (i = bm.attackGroup.length - 1; r.back.n < bm.attackGroup.length && i >= 0; i--) if ((c = bm.attackGroup[i]).calledUnit) {
                if (i >= r.back.n) seen[c.hero.config.id] = 1;
                else if (seen[c.hero.config.id]) { bm.attackGroup.splice(i, 1); EventDispatcher.shared().dispatchEvent(BattleEvent.killCalledUnit, c); }
            }
            r.back = st.want = null;
        }
        if (!r.paused) {
            if (on.roundCoolDown > 0 && !r.go || BattleManager.shared().castingBigSkill.length) return true;
            r.paused = true;
        }
        if (r.peek) return true;
        if (r.play >= 0) {
            var id = r.list[r.play].id;
            r.back = { round: on.getRound(), cd: on.hero.getSkills().map(function(k) { return k.cooldown; }), n: bm.attackGroup.length };
            r.play = -1;
            r.paused = false;
            r.replay = true;
            this.place(bm, true);
            st.want = { u: on, id: id, ult: this.slotOf(r.id, id) === 0, fresh: false };
            return true;
        }
        if (!r.go && !r.auto) return true;
        r.wait = r.paused = r.go = false;
        this.place(bm, true);   // người rơm bị đẩy, kéo thì về chỗ cũ
        return true;
    },
    // roundIncrease của tướng (bọc bên dưới): engine vừa ra xong đòn của một lượt. Không dựa vào onCast vì chiêu bị động, chiêu phụ phát kèm cũng báo onCast
    runCast: function(bm, unit) {
        var r = bm.nrDrill.run, sk = unit === (r && r.u) && !bm.nrDrill.redo && unit.idea && unit.idea.skill, turn = unit.getRound() + 1;
        if (!sk || r.wait && !r.replay) return;
        if (r.replay) { r.replay = false; bm.nrDrill.want.cast = true; return; }
        r.list.push({ turn: turn, id: (sk.sourceskill && !NR_DRILL_TURN[sk.config.id] ? sk.sourceskill : sk).config.id });
        r.view = r.list.length - 1;
        r.wait = r.dirty = r.follow = true;
        r.spent = r.ult;
        if (r.ult) { r.ult = false; bm.nrDrill.want = null; }
    },
    // ô chiêu của một mã chiêu: 0..6, -1 là đòn thường hoặc chiêu phụ
    slotOf: function(id, sid) {
        for (var i = 0; i < this.count(id); i++) if (this.skill(id, i).id == sid) return i;
        return -1;
    },
    onCast: function(bm, unit, act) {
        if (bm.nrDrill.run) return;
        var w = bm.nrDrill.want;
        if (w && !w.cast && !w.fresh && unit === w.u && act && act.skill && (act.skill.config.id >= 20000 || act.skill.config.id == w.id)) w.cast = true;
    }
};

// ---------------------------------------------------------------- màn chọn của Học Viện Ninja, cùng kiểu thẻ với Đấu Trường
var NrAcademy = {
    lv: function() { return Math.min(ConfigGlobalVar.ARENA_OPEN_LV, ConfigGlobalVar.SCHOOL_OPEN_LV); },
    view: function() {
        if (this._view) return this._view;
        return this._view = ArenaModeView.extend({
            ctor: function(main, school) { this._school = school; this._super(main); },
            initLayer: function() {
                var self = this, W = WINSIZE.width, H = WINSIZE.height, old = gamePlayer.team_lv < ConfigGlobalVar.SCHOOL_OPEN_LV;
                this.addChild(cc.LayerColor.create(cc.color(10, 15, 25, 240), W, H));
                NumUnit.initLabelYellow(W / 2, H - 95, this, 26, NR_T("HỌC VIỆN NINJA")).enableStroke(cc.color(50, 25, 0), 2);
                NumUnit.initLabel(W / 2, H - 120, this, 14, NR_T("Nơi rèn luyện, học chiêu và thử đội hình"), cc.color(190, 215, 240));
                var line = cc.LayerColor.create(cc.color(210, 165, 75, 180), 420, 2);
                line.setPosition(W / 2 - 210, H - 134);
                this.addChild(line);
                NumUnit.initBtnBack(50, H - 45, this, this.onClose, 3);
                // màn hẹp thì thu nhỏ 3 thẻ cho vừa
                var w = Math.min(350, Math.floor((W - 60) / 3)), h = 445, y = (H - 145) / 2 + 10, gap = w + Math.min(24, Math.floor((W - w * 3) / 4));
                this.createModeCard(W / 2 - gap, y, w, h, {
                    bgImage: "res/background/academy_mode_school.jpg",
                    badge: NR_T("RÈN LUYỆN MỖI NGÀY"), badgeColor: cc.color(210, 120, 20, 240), borderColor: cc.color(240, 180, 50, 255),
                    title: NR_T("HỌC VIỆN"), titleColor: cc.color(255, 225, 100),
                    lines: [NR_T("• Huấn luyện theo bài, nhận Bí Kíp"), NR_T("• Khảm Bí Kíp cho tướng"), NR_T("• Ghép để nâng cấp Bí Kíp")],
                    btnText: old ? NR_T("MỞ Ở LV") + ConfigGlobalVar.SCHOOL_OPEN_LV : NR_T("VÀO HỌC VIỆN"),
                    open: function() {
                        if (old) { NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.SCHOOL_OPEN_LV + LANSTR.jiopen); return; }
                        self._school();
                        self.onClose();
                    }
                });
                this.createModeCard(W / 2, y, w, h, {
                    bgImage: "res/background/academy_mode_drill.jpg",
                    badge: NR_T("HỌC CHIÊU TỪNG TƯỚNG"), badgeColor: cc.color(30, 130, 80, 240), borderColor: cc.color(95, 205, 135, 255),
                    title: NR_T("LUYỆN SKILL"), titleColor: cc.color(150, 240, 175),
                    lines: [NR_T("• Xem chiêu trên người rơm, đủ 107 tướng"), NR_T("• Trả lời câu hỏi, ôn lại theo ngày"), NR_T("• Chọn tướng hợp để thắng từng trận")],
                    btnText: NR_T("VÀO LUYỆN"),
                    open: function() { self.scheduleOnce(function() { NrDrill.open(); }, 0); }
                });
                this.createModeCard(W / 2 + gap, y, w, h, {
                    bgImage: "res/background/arena_mode_solo.jpg",
                    badge: NR_T("TỰ XẾP CẢ HAI ĐỘI"), badgeColor: cc.color(35, 100, 190, 240), borderColor: cc.color(90, 165, 240, 255),
                    title: NR_T("SOLO HAI ĐỘI"), titleColor: cc.color(140, 205, 255),
                    lines: [NR_T("• Tự chọn tướng cho cả hai đội"), NR_T("• Chỉnh bí kíp, ngọc, nhẫn cụ từng tướng"), NR_T("• Luật như đấu trường, không giới hạn lượt")],
                    btnText: NR_T("XẾP ĐỘI"),
                    open: function() { SoloTeam.open(); }
                });
            }
        });
    }
};

// ---------------------------------------------------------------- hình khống chế bị thiếu, cho mọi trận
// Khoảng 38 chiêu có khống chế nhưng bảng buff_effect gốc (cả bản online) không có dòng hình (Sai chiêu 2+...), nên tướng trúng chiêu
// mà không thấy gì. Hiện hình chung của game: choáng / bị nhốt, ngủ, câm lặng, khóa chakra. Chỉ là hình: chỉ đọc trạng thái, không đụng cách tính.
// Trận trực tiếp (FightScene) đọc thẳng trạng thái; video (ReplayScene) không có trạng thái nên lúc mô phỏng ghi sẵn vào replaydata.data.cc:
// { mốc thời gian: [[id đơn vị, mã hình, 0 = tắt], ...] }. Video quay trước bản này không có cc thì như cũ.
var NrMark = {
    KIND: { 5: 2002, 65: 2002, 35: 2002, 42: 1124, 14: 2004, 53: 2026 },
    // mã hình buff của chiêu trong bảng gốc, 0 = không có
    own: function(id) {
        if (this._src !== Config.buffEffect) {
            this._src = Config.buffEffect;
            this._own = {};
            for (var k in this._src) { var r = this._src[k]; if (!(r.skill_id in this._own)) this._own[r.skill_id] = r.effect_id > 0 ? r.effect_id : 0; }
        }
        return this._own[id] || 0;
    },
    of: function(u, now) {
        var got = 0, has = {};
        if (u.getHp() <= 0) return 0;
        for (var i = 0; i < u.actions.length; i++) {
            var sk = u.actions[i].skill;
            for (var j = 0; j < 3; j++) {
                var e = sk.effects[j], id = this.KIND[e._buffStatus], own;
                if (!id || !e.isactive || e._immunityType || !e.doEffStarted || e.removePoint <= now) continue;
                own = this.own(sk.config.id);
                if (own) has[own] = 1; else if (!got) got = id;
            }
        }
        return has[got] ? 0 : got;          // chiêu khác đã hiện đúng hình này rồi
    },
    show: function(unitId, id) {
        var c = FightDataManager.instance().getCharacterById(unitId), fx;
        if (!c || id === (c._buffEffectArr.nrMark ? c.nrMark : 0)) return;
        c.nrMark = id;
        c.removeBuffEffect("nrMark");
        if (!id || !(fx = SkillHelper.instance().getArmatureAnimation(id, "effect"))) return;
        juggler.add(fx);
        fx.setPosition(0, 120);
        fx.gotoAndPlay("effect");
        c.addBuffEffect(fx, "nrMark", 0);
    },
    units: function(bm) { return bm.attackGroup.concat(bm.defenceGroup); },
    live: function(mgr) {
        for (var i = 0, now = mgr.battleTime(), l = this.units(mgr.battleModle); i < l.length; i++) this.show(l[i].id, this.of(l[i], now));
    },
    record: function(mgr, time) {
        var data = mgr.replaydata.data, l = this.units(mgr.battleModle), i, id;
        for (i = 0; i < l.length; i++) {
            id = this.of(l[i], time);
            if (id === (l[i].nrMarkRec || 0)) continue;
            l[i].nrMarkRec = id;
            if (!data.cc) data.cc = {};
            (data.cc[time] = data.cc[time] || []).push([l[i].id, id]);
        }
    },
    replay: function(layer) {
        var cc = layer.bm.replaydata.data.cc, l = cc && cc[layer.timepoint];
        for (var i = 0; l && i < l.length; i++) this.show(l[i][0], l[i][1]);
    }
};
(function() {
    var safe = function(f) { try { f(); } catch (e) { if (!NrMark.err) { NrMark.err = String(e); cc.log("NrMark: " + e); } } };
    var step = BattleManager.prototype.onProcess;
    BattleManager.prototype.onProcess = function() {
        var self = this, time = this.replaydata ? this.battleTime() : 0, end = step.apply(this, arguments);
        if (!end && this.replaydata && this.battleModle && !this.isCheck()) safe(function() { NrMark.record(self, time); });
        return end;
    };
    var update = BattleManager.prototype.update;       // chỉ FightScene gọi, mỗi khung hình
    BattleManager.prototype.update = function() {
        var self = this, d = this.battleModle && this.battleModle.nrDrill, r;
        if (d && d.run && d.run.paused) { this._lastBeat = Cache.getServerTime() - this._battlePause; return; }     // Đánh thử: dừng để đọc
        r = update.apply(this, arguments);
        if (this.battleModle && this._isRunning && this.isBattleInRunning) safe(function() { NrMark.live(self); });
        return r;
    };
    if (typeof ReplayLayer !== "undefined") {
        var act = ReplayLayer.prototype.dispatchAction;
        ReplayLayer.prototype.dispatchAction = function() {
            var self = this, r = act.apply(this, arguments);
            safe(function() { NrMark.replay(self); });
            return r;
        };
    }
    // Tướng chết quá 2,5 giây bị gỡ khỏi _charactersArr nhưng còn nằm trong _charactersById, nên người được hồi sinh với đúng mã đó
    // không nhận được sự kiện nào nữa: không ra chiêu, không trúng đòn, không gục, cuối trận còn ăn mừng. Gỡ mục cũ trước khi dùng.
    if (typeof CharacterLayer !== "undefined") {
        var byId = CharacterLayer.prototype.getCharacterById, join = CharacterLayer.prototype.addCharacter;
        CharacterLayer.prototype.getCharacterById = function(id) {
            var c = this._charactersById[id];
            if (c && this._charactersArr.indexOf(c) < 0) delete this._charactersById[id];
            return byId.apply(this, arguments);
        };
        // giả chết rồi sống lại: hình còn mang trạng thái gục nên không đi, không giật, không hiện máu tới khi ra chiêu
        var revie = FightDataManager.prototype.onRevieHandler;
        FightDataManager.prototype.onRevieHandler = function(key, time, unit) {
            var c = this.getCharacterById(unit.id);
            if (c && c.actionState === KACTIONSTATE_KNOCKEDOUT) c.actionState = KACTIONSTATE_IDLE;
            return revie.apply(this, arguments);
        };
        CharacterLayer.prototype.addCharacter = function(c) {
            this.getCharacterById(c.data.id);
            return join.apply(this, arguments);
        };
    }
    var res = NumUnit.prepareLoadingRes;
    NumUnit.prepareLoadingRes = function() {
        var out = res.apply(this, arguments);
        [2002, 1124, 2004, 2026].forEach(function(id) {
            ["texture_effect_" + id + ".json", "texture_effect_" + id + ".png", "skeleton_effect_" + id + ".json"].forEach(function(f) { if (out.indexOf("res/character/" + f) < 0) out.push("res/character/" + f); });
        });
        return out;
    };
})();

// ---------------------------------------------------------------- gắn vào engine và màn trận
(function() {
    var model = Hero.getHeroAwakenIconId;
    Hero.getHeroAwakenIconId = Hero.getHeroModelId = function(hero) { return hero && hero.nrMate ? NrDrill.MATE : model.apply(this, arguments); };
    var idea = BattleAI.prototype.getIdea;
    BattleAI.prototype.getIdea = function(bm, unit, mature) {
        var st = bm && bm.nrDrill;
        if (!st) return idea.apply(this, arguments);
        var w = st.want, run = st.run;
        if (run && !run.ult && !run.replay) return run.u === unit && st.on === unit && !st.redo && !run.wait && !mature ? idea.apply(this, arguments) : null;
        if (!w || w.cast || w.fresh || w.u !== unit) return null;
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
        if (w.form && sk.clonesk) sk.clonesk.config = Config.skill[w.form];
        r.skill = sk;
        r.target = t.t;
        r.appendTargets = t.ta;
        return r.target ? r : null;
    };
    var up = BattleUnit.prototype.roundIncrease;
    BattleUnit.prototype.roundIncrease = function() {
        var bm = BattleManager.shared().battleModle;
        if (bm && bm.nrDrill && bm.nrDrill.run) NrDrill.runCast(bm, this);
        return up.apply(this, arguments);
    };
    // BattleUnit.canCastSkill đọc thẳng nextidea.target: avatar dò chiêu lúc không ai được gọi thì trả "chưa tung được"
    var can = BattleUnit.prototype.canCastSkill;
    BattleUnit.prototype.canCastSkill = function(bmg) {
        var bm = bmg && bmg.battleModle, w = bm && bm.nrDrill && bm.nrDrill.want;
        if (bm && bm.nrDrill && (!w || w.cast || w.fresh || w.u !== this || !w.ult || !bmg.getIdea(this, true))) return false;
        return can.apply(this, arguments);
    };
    // thanh tướng (đang giấu) chỉ dựng cho tướng thật, không dựng cho người rơm đồng đội
    if (typeof FightHudPanel !== "undefined") {
        var hud = FightHudPanel.prototype.setData;
        FightHudPanel.prototype.setData = function(g) {
            var l = g, i;
            if (g && g.length && g.some(function(u) { return u.hero && u.hero.nrMate; })) for (l = [], i = 0; i < g.length; i++) if (!g[i].hero.nrMate) l.push(g[i]);
            return hud.call(this, l);
        };
    }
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
    // Học Viện Ninja: bấm vào thì chọn tính năng cũ, Luyện skill hoặc Solo hai đội. Hai phần sau mở cùng cấp Đấu Trường như trước,
    // chỉ thẻ Học Viện giữ cấp gốc (52). Đánh xong bài tập của Học Viện thì initView gọi goSchool: vào thẳng tính năng cũ
    if (typeof MainSceneLayer !== "undefined" && typeof ArenaModeView !== "undefined") {
        var school = MainSceneLayer.prototype.goSchool, view = MainSceneLayer.prototype.initView;
        MainSceneLayer.prototype.initView = function() {
            this._nrBack = true;
            try { return view.apply(this, arguments); } finally { this._nrBack = false; }
        };
        MainSceneLayer.prototype.goSchool = function() {
            if (this._nrBack) return school.apply(this, arguments);
            if (gamePlayer.team_lv < NrAcademy.lv()) { NumUnit.prompts(LANSTR.teamlevelto + NrAcademy.lv() + LANSTR.jiopen); return; }
            var self = this;
            this.addChild(new (NrAcademy.view())(this, function() { school.call(self); }), tagMain.NINJA_MAIN_LAYER, this.popupTag);
        };
    }
})();

// ---------------------------------------------------------------- vẽ bằng khung, nút, icon có sẵn của game (NumUnit)
var NR_DRILL_C = {
    text: cc.color(243, 238, 224), dim: cc.color(168, 194, 220), gold: cc.color(255, 214, 90), head: cc.color(117, 223, 220),
    phy: cc.color(255, 176, 96), mag: cc.color(120, 206, 255), mix: cc.color(214, 180, 255), ok: cc.color(140, 232, 120), bad: cc.color(255, 130, 110)
};
var NrDrillUI = {
    label: function(p, s, x, y, size, color, w, ax, ay) { return NumUnit.initLabel(x, y, p, size, String(s), color || NR_DRILL_C.text, null, w || 0, 0, ax, ay); },
    center: function(p, s, x, y, size, color, w, ay) {
        var l = this.label(p, s, x, y, size, color, w, 0.5, ay);
        l.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);
        return l;
    },
    title: function(p, s, x, y, size, ax) { return NumUnit.initLabelYellow(x, y, p, size, String(s), NR_DRILL_C.gold, null, 0, 0, ax); },
    fit: function(l, w) { if (l.width > w) l.setScale(w / l.width); return l; },
    img: function(p, name, x, y, scale, z) { var n = NumUnit.initImage(x, y, name, p, z || 0); if (scale) n.setScale(scale); return n; },
    nine: function(p, x, y, w, h, name, inset, z) {
        var n = cc.Scale9Sprite.createWithSpriteFrameName(name, inset);
        n.width = w; n.height = h;
        n.setPosition(x, y);
        p.addChild(n, z || 0);
        return n;
    },
    board: function(p, x, y, w, h) { return this.nine(p, x, y, w, h, "board_fight_choose.png", cc.rect(40, 40, 683, 370)); },
    pane: function(p, x, y, w, h) { return NumUnit.initScale9Sprite(x, y, w, h, p, 4); },
    // nút của game: big / mid / small màu cam, blue màu xanh; w: bề rộng mong muốn
    button: function(p, kind, s, x, y, w, cb, size) {
        var m = { big: ["button_big", 346], mid: ["button_middle", 181], small: ["button_small", 126], blue: ["button_small_blue", 114] }[kind], k = w / m[1];
        var b = NumUnit.initButtonUI("#" + m[0] + "_up.png", "#" + m[0] + "_down.png", function() {
            try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ }
            cb();
        }, p);
        b.setPosition(x, y);
        b.setScale(k);
        p.addChild(b, 2);
        // chữ đặt cạnh nút (không nằm trong nút) để không bị co theo tỉ lệ nút
        var l = NumUnit[kind === "blue" ? "initLabelBlue" : "initLabelYellow"](x, y, p, size || 22, s);
        l.setLocalZOrder(3);
        this.fit(l, w * 0.86);
        return b;
    },
    // nút vuông chỉ có icon (viền theo nút phát lại của game)
    iconButton: function(p, up, down, x, y, size, cb) {
        var b = NumUnit.initButtonUI(up, down, function() {
            try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ }
            cb();
        }, p);
        b.setPosition(x, y);
        b.setScale(size / 114);
        p.addChild(b, 3);
        return b;
    },
    // base: ảnh lúc chưa thức tỉnh
    headName: function(id, base) {
        var ic = String(Config.hero[id].icon), up = "head_" + (Number(ic) + 1) + ".jpg", old = "head_" + ic + ".jpg";
        NumUnit.nrEnsureFrame("#" + up);
        return "#" + (!base && cc.spriteFrameCache.getSpriteFrame(up) ? up : old);
    },
    // ảnh tướng + khung phẩm chất q (1..18). Trang xem chiêu, Đánh thử, câu hỏi: khung đúng phẩm đang xem.
    // Ngoài danh sách màu khung cho biết tiến độ (xám, tím, vàng) theo ý người dùng; màn chọn tướng của câu hỏi và tình huống dùng QUALITY, đúng khung lúc vào trận (server: maxHero)
    QUALITY: 17,
    head: function(p, id, x, y, size, q, base) {
        var n = new cc.Node();
        n.setPosition(x, y);
        n.setScale(size / 114);
        p.addChild(n, 1);
        try { var h = this.img(n, this.headName(id, base), 0, 0); if (h.width) h.setScale(100 / h.width); } catch (e) { cc.log("drill head " + id + ": " + e); }
        this.img(n, "#head_quality_" + (q || 14) + ".png", 0, 0);
        return n;
    },
    icon: function(p, id, i, x, y, size, on) {
        var n = new cc.Node();
        n.setPosition(x, y);
        n.setScale(size / 100);
        p.addChild(n, 1);
        try { this.img(n, "#skill_" + NrDrill.skill(id, i).img_id + ".jpg", 0, 0); } catch (e) { cc.log("drill icon " + id + ": " + e); }
        if (NrDrill.locked(id, i)) {        // phẩm đang xem chưa mở chiêu này
            var dark = cc.LayerColor.create(cc.color(5, 10, 22, 190), 92, 92);
            dark.setPosition(-46, -46);
            n.addChild(dark);
        }
        this.img(n, on ? "#item_frame_5.png" : "#item_frame_3.png", 0, 0);
        return n;
    },
    // ô đòn đánh thường: không có icon riêng trong game nên dùng hình kunai
    normalIcon: function(p, x, y, size, on) {
        var z = size - 5, dark = cc.LayerColor.create(cc.color(78, 128, 168, 255), z, z), k;
        dark.setPosition(x - z / 2, y - z / 2);
        p.addChild(dark, 1);
        k = this.img(p, "#effect_1092_01.png", x, y, size / 46, 2);
        k.setRotation(-45);
        this.img(p, on ? "#item_frame_5.png" : "#item_frame_3.png", x, y, size / 100, 3);
    },
    // bảng mô tả chiêu: cột nhãn + nội dung, tự thu nhỏ chữ cho vừa chiều cao h. Trả số pixel đã dùng.
    // phần tử thứ 4 của dòng: đứng cạnh dòng trước nếu cả hai đều ngắn hơn nửa bảng
    rows: function(p, rows, x, top, w, h) {
        for (var z = 18; ; z--) {
            var y = top, made = [], col = 0, prev = null, py = 0, k, a, b, half;
            for (k = 0; k < rows.length; k++) {
                made.push(a = this.label(p, rows[k][0], x, y, z, NR_DRILL_C[rows[k][2] === "up" ? "gold" : rows[k][2] === "off" ? "dim" : "head"], 0, 0, 1));
                col = Math.max(col, a.width + z * 0.7);
            }
            for (k = 0; k < rows.length; k++) {
                a = made[k];
                b = this.label(p, rows[k][1], x + col, y, z, NR_DRILL_C[rows[k][2] === "off" ? "dim" : rows[k][2]] || NR_DRILL_C.text, 0, 0, 1);
                half = rows[k][3] && prev && prev.width <= w / 2 - col - z && b.width <= w / 2 - a.width - z * 0.7;
                if (half) {
                    a.setPosition(x + w / 2, py);
                    b.setPosition(x + w / 2 + a.width + z * 0.7, py);
                } else {
                    if (b.width > w - col) { b.removeFromParent(true); b = this.label(p, rows[k][1], x + col, y, z, NR_DRILL_C[rows[k][2] === "off" ? "dim" : rows[k][2]] || NR_DRILL_C.text, w - col, 0, 1); }
                    a.setPosition(x, y);
                    py = y;
                    y -= b.getContentSize().height + z * 0.28;
                }
                made.push(b);
                prev = b;
            }
            if (top - y <= h + z * 0.28 || z <= 12) return top - y;
            for (k = 0; k < made.length; k++) made[k].removeFromParent(true);
        }
    }
};
// vùng bấm hình chữ nhật cho ô tự ghép (đáp án, icon chiêu); nút thường dùng NumUnit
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
            if (q.x >= it.x && q.y >= it.y && q.x <= it.x + it.w && q.y <= it.y + it.h) return it;
        }
        return null;
    },
    clear: function() { this.items = []; },
    // vùng tâm (x, y) trong toạ độ của node
    add: function(node, x, y, w, h, cb) { this.items.push({ node: node, x: x - w / 2, y: y - h / 2, w: w, h: h, cb: cb }); }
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
            var h = pool[Math.floor(Math.random() * pool.length)], j = Math.floor(Math.random() * NrDrill.count(h));
            if (h === id || NrDrill.passive(h, j) !== ps) continue;
            var g = this.sig(h, j), good = true;
            for (var k = 0; good && k < opts.length; k++) good = opts[k].s !== NrDrill.text(h, j) && this.differ(opts[k].g, g);
            if (good) opts.push({ s: NrDrill.text(h, j), g: g });
        }
        return opts.length < 3 ? null : { k: "what", id: id, i: i, opts: this.shuffle(opts) };
    },
    // như trên nhưng hỏi bản thường của chiêu ở một phẩm thấp; một đáp án nhiễu là chính chiêu đó lúc max, nếu lời khác nhau
    whatLow: function(id, pool) {
        var l = NR_DRILL_RANK[id], a = [], k, i, x, max, good;
        for (k = 0; k < l.length - 1; k++) for (i = 0; i < 5; i++) if (l[k].s[i] > 0 && NR_DRILL_LOW[l[k].s[i]]) a.push([l[k].q, i]);
        this.shuffle(a);
        for (k = 0; k < a.length; k++) {
            i = a[k][1];
            max = NrDrill.text(id, i);
            NrDrill.q = a[k][0];
            good = NrDrill.canShow(id, i) && NrDrill.text(id, i) !== max;
            NrDrill.q = 17;
            if (!good || !(x = this.what(id, i, pool))) continue;
            for (var j = 0, no = true; j < 3; j++) {
                if (x.opts[j].ok) { NrDrill.q = a[k][0]; x.opts[j].s = NrDrill.text(id, i); NrDrill.q = 17; }
                else if (no) { x.opts[j].s = max; no = false; }
            }
            x.q = a[k][0];
            return x;
        }
        return null;
    },
    // "chiêu này của ai?": 4 tướng, ưu tiên tướng đang trên sân; tướng nhiễu không có chiêu nào tương tự
    who: function(id, i, stage, pool) {
        var g = this.sig(id, i), opts = [{ h: id, ok: true }], used = {}, cand = this.shuffle(stage.slice(0)).concat(this.shuffle(pool.slice(0)));
        used[id] = 1;
        for (var n = 0; n < cand.length && opts.length < 4; n++) {
            var h = cand[n], good = !used[h];
            for (var j = 0; good && j < NrDrill.count(h); j++) good = this.differ(this.sig(h, j), g);
            if (good) { used[h] = 1; opts.push({ h: h }); }
        }
        return opts.length < 4 ? null : { k: "who", id: id, i: i, opts: this.shuffle(opts) };
    },
    // chiêu đem hỏi: khác nhau trong một tướng
    pick: function(id, n, show) {
        var a = [];
        for (var i = 0; i < NrDrill.count(id); i++) if (!show || NrDrill.canShow(id, i)) a.push(i);
        return this.shuffle(a).slice(0, n);
    },
    // tướng mới: 1 câu "làm gì" sau khi xem chiêu + 1 câu "của ai"; tướng ôn: 1 câu bất kỳ
    build: function(d) {
        // tướng quen thì đáp án nhiễu cũng lấy trong nhóm quen
        var fam = d.ids.slice(0, d.fam), poolOf = function(id) { return fam.indexOf(id) >= 0 ? fam : d.ids; }, stage = d.learn.concat(d.review), a = [], b = [], i, q;
        for (i = 0; i < d.learn.length; i++) {
            var id = d.learn[i], s = this.pick(id, 1, true)[0], rest = this.pick(id, 9);
            if ((q = this.what(id, s, poolOf(id)))) a.push(q);
            if ((q = this.whatLow(id, poolOf(id)))) a.push(q);
            for (var k = 0; k < rest.length; k++) if (rest[k] !== s && (q = this.who(id, rest[k], stage, poolOf(id)))) { b.push(q); break; }
        }
        for (i = 0; i < d.review.length; i++) {
            var rid = d.review[i];
            q = Math.random() < 0.33 ? this.whatLow(rid, poolOf(rid)) : Math.random() < 0.5 ? this.what(rid, this.pick(rid, 1, true)[0], poolOf(rid)) : this.who(rid, this.pick(rid, 1)[0], stage, poolOf(rid));
            if (!q) q = this.what(rid, this.pick(rid, 1, true)[0], poolOf(rid));
            if (q) b.push(q);
        }
        return this.shuffle(a).concat(this.shuffle(b));
    }
};

// ---------------------------------------------------------------- sân tập: bảng dưới màn hình trận
var NrDrillStage = cc.Layer.extend({
    ctor: function(fight, bm) {
        this._super();
        var d = bm.nrDrill.d, self = this, i, k;
        this.bm = bm;
        this.d = d;
        this.q = NrDrill.q = 17;        // phẩm đang chọn ở trang xem chiêu
        Loading.addPlist(["res/hero_head.plist", "res/fight_map_main.plist"].concat(NrDrill.RES));
        this.pad = new NrDrillPad(this);
        this.miss = {};        // tướng trả lời sai trong bài này
        this.steps = [];
        this.stat = {};
        for (i = 0; i < d.learn.length; i++) {
            for (k = 0; k < NrDrill.count(d.learn[i]); k++) this.steps.push({ k: "see", id: d.learn[i], i: k });
            if (d.watch || NR_DRILL_HIDE[d.learn[i]]) this.steps.push({ k: "see", id: d.learn[i], i: -1 });
        }
        this.nSee = this.steps.length;
        this.quiz = d.watch ? [] : NrDrillQuiz.build(d);
        this.steps = this.steps.concat(this.quiz);
        this.at = -1;
        // giấu thanh tướng và các nút Auto, x3 của trận thường
        if (fight.fightHudPanel) fight.fightHudPanel.setVisible(false);
        var hide = [fight._btn_auto, fight._btn_speed];
        for (i = 0; i < 2; i++) if (hide[i]) { cc.eventManager.removeListeners(hide[i]); hide[i].setVisible(false); }
        BattleManager.shared().setSpeed(1);
        EventDispatcher.shared().addListener(BattleEvent.onCast, function(key, tp, unit, act) { NrDrill.onCast(bm, unit, act); }, this);
        this.schedule(function(dt) {
            var run = bm.nrDrill.run;
            NrDrill.tick(bm);
            NrDrill.brawl(bm, dt);
            run = bm.nrDrill.run;
            if (run && run.dirty) self.drawRun();
        }, 0);
        this.next();
    },
    onExit: function() {
        NrDrill.q = 17;
        this.unfx();
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    },
    // hiệu ứng đầy nộ của avatar trong trận (BattleAvatar.onHeadFire / onHeadEnergy): lửa sau ảnh, viền sáng trước ảnh
    full: function(n) {
        var self = this;
        [["fire_head", -2, 20, -2], ["energy_light", 0, 0, 2]].forEach(function(f) {
            var e = DragonBonesNode.create("skeleton_fight_" + f[0], "texture_fight_" + f[0], "effect_fight_" + f[0]);
            if (!e) return;
            e.setPosition(f[1], f[2]);
            n.addChild(e, f[3]);
            e.gotoAndPlay("effect");
            departJuggler.add(e);
            self.fx.push(e);
        });
    },
    unfx: function() {
        for (var i = 0; this.fx && i < this.fx.length; i++) departJuggler.remove(this.fx[i]);
        this.fx = [];
    },
    stats: function(id) { var k = id + "/" + NrDrill.rankAt(id); return this.stat[k] || (this.stat[k] = NrDrill.stats(this.bm, id)); },
    // bảng dưới: rộng vừa màn, chừa tai thỏ
    frame: function() {
        this.unfx();
        this.strip = null;      // gỡ khỏi màn là mất đối tượng gốc, gọi tiếp sẽ ném lỗi
        if (this.root) this.root.removeFromParent(true);
        this.pad.clear();
        var W = this.W = Math.min(1190, WINSIZE.width - 130), H = this.H = 256, r = this.root = new cc.Node();
        r.setPosition((WINSIZE.width - W) / 2, 4);
        this.addChild(r);
        NrDrillUI.board(r, W / 2, H / 2, W, H);
        return r;
    },
    // cột trái: ảnh tướng, tên, bước mấy
    who: function(r, id, step, q) {
        var low = NR_DRILL_RANK[id][NrDrill.rankAt(id)].q, n = NrDrillUI.head(r, id, 80, 160, 104, q || low, low < 12);       // khung đúng phẩm ghi dưới tên
        NrDrillUI.fit(NrDrillUI.center(r, NrDrill.name(id), 80, 90, 19, NR_DRILL_C.gold), 136);
        NrDrillUI.fit(NrDrillUI.center(r, step, 80, 64, 15, NR_DRILL_C.dim), 140);
        return n;
    },
    // đổi phẩm: mũi tên trái / phải, chỉ qua các phẩm làm đổi chiêu của tướng, nhảy luôn tới chiêu vừa đổi
    rankRow: function(r, s, y) {
        var self = this, l = NR_DRILL_RANK[s.id], at = NrDrill.rankAt(s.id);
        NrDrillUI.fit(NrDrillUI.center(r, NrDrill.rankName(s.id), 80, y, 17, NR_DRILL_C.text), 76);
        [-1, 1].forEach(function(dir) {
            var to = l[at + dir], b, i, x = 80 + dir * 56;
            if (!to) return;        // hết phẩm thì không vẽ mũi tên
            NrDrillUI.img(r, dir < 0 ? UiRes.button_arrow_left : UiRes.button_arrow_right, x, y, 0.34, 1);
            self.pad.add(r, x, y, 52, 50, function() {
                try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ }
                b = l[at];
                for (i = 0; i < 5 && b.s[i] === to.s[i]; i++) { /* tìm chiêu đổi */ }
                if (i === 5) {
                    i = s.i;
                    for (var t = 5; t < NrDrill.count(s.id); t++) if ((NR_DRILL_TEXT[s.id][t].q > b.q) !== (NR_DRILL_TEXT[s.id][t].q > to.q)) { i = t; break; }
                }
                self.q = at + dir === l.length - 1 ? 17 : to.q;
                self.go(s.id, i, s.ask);
            });
        });
    },
    // cột phải: nút chính ở dưới, icon phát lại chiêu ở trên nó
    buttons: function(r, text, cb, again) {
        NrDrillUI.button(r, "mid", text, this.W - 112, 48, 184, cb, 24);
        if (again) NrDrillUI.iconButton(r, UiRes.button_replay_up, UiRes.button_replay_down, this.W - 112, 118, 66, again);
    },
    // dòng tiêu đề chiêu + bảng mô tả
    detail: function(r, id, i, top, note) {
        var x = 170, w = this.W - 170 - 212, t = NrDrill.data(id, i), st = this.stats(id);
        var h1 = NrDrillUI.title(r, NrDrill.label(i) + (i >= 5 ? NR_T(" (chọn 1 trong 2)") : "") + ": " + String(NrDrill.skill(id, i).name).trim(), x, top - 12, 21, 0);
        var tag = NrDrillUI.label(r, NrDrill.kind(id, i) + (t.k ? "  |  " + (t.k === "v" ? NR_T("Sát thương vật lý") : t.k === "c" ? NR_T("Sát thương chakra") : NR_T("Vật lý và chakra")) : "") + "  |  " + NR_T("Mở ở ") + NrDrill.rank(t.q), x + w, top - 12, 16, NR_DRILL_C[t.k === "v" ? "phy" : t.k === "c" ? "mag" : t.k ? "mix" : "dim"], 0, 1);
        NrDrillUI.fit(h1, w - tag.width - 20);
        if (note) NrDrillUI.fit(NrDrillUI.label(r, note, x, 21, 14, NR_DRILL_C.dim, 0, 0), w);
        NrDrillUI.rows(r, NrDrill.rows(id, i, st), x, top - 32, w, top - (note ? 64 : 50));
    },
    // trang đòn đánh thường. Nhiều kiểu (Boruto): mỗi kiểu một dòng, chạm dòng nào diễn đúng kiểu đó, dòng đang diễn màu vàng
    normal: function(r, s) {
        var self = this, x = 170, w = this.W - 382, h = NR_DRILL_HIDE[s.id], u = NrDrill.unitOf(this.bm, s.id), t, tag, h1, i;
        if (!h) {
            t = NR_DRILL_TURN[u ? NrDrill.normal(u) : s.id] || NR_DRILL_TURN[s.id];
            h1 = NrDrillUI.title(r, NR_T("Đòn đánh thường"), x, 155, 21, 0);
            tag = NrDrillUI.label(r, t.k === "v" ? NR_T("Sát thương vật lý") : t.k === "c" ? NR_T("Sát thương chakra") : NR_T("Vật lý và chakra"), x + w, 155, 16, NR_DRILL_C[t.k === "v" ? "phy" : t.k === "c" ? "mag" : "mix"], 0, 1);
            NrDrillUI.fit(h1, w - tag.width - 20);
            NrDrillUI.rows(r, NrDrill.rowsOf(t, this.stats(s.id), false), x, 135, w, 117);
            return;
        }
        NrDrillUI.title(r, NR_T("Đòn đánh thường: mỗi lần đánh ngẫu nhiên 1 trong ") + h.length, x, 156, 20, 0);
        for (i = 0; i < h.length; i++) (function(k) {
            var y = 120 - k * 38, on = k === (s.form || 0), play = function() { s.form = k; self.drawSee(s); };
            if (u) NrDrillUI.iconButton(r, "res/nr_drill_play_up.png", "res/nr_drill_play_down.png", x + 17, y, 34, play);
            NrDrillUI.label(r, h[k][0], x + (u ? 44 : 0), y, 18, NR_DRILL_C[on ? "gold" : "head"], 0, 0);
            NrDrillUI.fit(NrDrillUI.label(r, h[k][1].charAt(0).toUpperCase() + h[k][1].slice(1), x + 142, y, 18, NR_DRILL_C[on ? "gold" : "text"], 0, 0), w - 142);
            if (u) self.pad.add(r, x + 40 + (w - 40) / 2, y, w - 40, 36, play);
        })(i);
    },
    cast: function(s) { return NrDrill.cast(this.bm, s.id, s.i, s.form); },
    next: function() {
        var s = this.steps[++this.at];
        if (!s) return this.finish();
        if (s.k === "see") this.drawSee(s); else this.drawAsk(s);
    },
    // tới trang chiêu i của tướng id (i = -1: đòn đánh thường). ask: đang mở từ một câu hỏi, xem xong quay lại câu đó
    go: function(id, i, ask) {
        if (ask) return this.drawSee({ k: "see", id: id, i: i, ask: ask });
        for (var k = 0; k < this.nSee; k++) if (this.steps[k].id === id && this.steps[k].i === i) { this.at = k - 1; return this.next(); }
        // đòn thường không nằm trong bài học: xem xong thì đi tiếp sau trang cuối của tướng đó
        for (k = this.nSee - 1; k >= 0 && this.steps[k].id !== id; k--) { /* tìm trang cuối */ }
        this.at = k;
        this.drawSee({ k: "see", id: id, i: i });
    },
    // trang đầu của tướng kế tiếp trong bài, hết tướng thì vào câu hỏi
    skip: function() {
        var id = this.steps[this.at].id;
        while (this.at + 1 < this.nSee && this.steps[this.at + 1].id === id) this.at++;
        this.next();
    },
    // xem lại skill trước khi trả lời: câu "làm gì" xem tướng đang hỏi, câu "của ai" xem cả 4 tướng trong đáp án
    peek: function(s) { this.q = s.q || 17; this.go(s.k === "what" ? s.id : s.opts[0].h, 0, s); },
    drawSee: function(s) {
        NrDrill.q = this.q;
        var self = this, ask = s.ask, shown = this.cast(s), r = this.frame(), W = this.W, n = NrDrill.count(s.id), i, note;
        this.who(r, s.id, "");
        this.rankRow(r, s, this.d.watch ? 54 : 61);
        if (!this.d.watch && !ask) NrDrillUI.label(r, (this.at + 1) + "/" + this.nSee, W - 82, 208, 15, NR_DRILL_C.dim, 0, 1);
        // các tướng trong bài: chạm để chuyển
        var team = this.d.watch ? [] : !ask ? this.d.learn : ask.k === "who" ? ask.opts.map(function(o) { return o.h; }) : [], size = team.length > 3 ? 29 : 33;
        if (team.length > 1) for (i = 0; i < team.length; i++) (function(id, x) {
            NrDrillUI.head(r, id, x, 29, size, id === s.id ? 14 : 1);
            self.pad.add(r, x, 26, size + 4, size + 8, function() { self.go(id, 0, ask); });
        })(team[i], 80 + (i - (team.length - 1) / 2) * (size + 4));
        // hàng icon: chạm để nhảy tới chiêu đó
        var step = Math.min(92, (W - 382) / (n + 1));
        for (i = 0; i <= n; i++) (function(k) {
            var x = 170 + 26 + k * step, on = k === (s.i < 0 ? n : s.i);
            if (k < n) NrDrillUI.icon(r, s.id, k, x, 214, on ? 56 : 46, on);
            else NrDrillUI.normalIcon(r, x, 214, on ? 56 : 46, on);
            NrDrillUI.center(r, k < n ? NrDrill.label(k) : NR_T("Đòn thường"), x, 180, 14, on ? NR_DRILL_C.gold : NR_DRILL_C.dim);
            self.pad.add(r, x, 204, step - 4, 72, function() { self.go(s.id, k < n ? k : -1, ask); });
        })(i);
        if (s.i < 0) {
            this.normal(r, s);
        } else {
            if (!shown) note = NrDrill.passive(s.id, s.i) || NrDrill.locked(s.id, s.i) ? "" : !NrDrill.unitOf(this.bm, s.id) ? NR_T("Tướng này không có trong bài nên chỉ xem được mô tả.") : NR_T("Chiêu này chỉ ra trong trận thật, sân tập không diễn được.");
            this.detail(r, s.id, s.i, 167, note);
        }
        // vào trận: đánh cả trận của tướng chứ không riêng chiêu đang xem, nên nằm ở ảnh tướng (có hàng tướng nhỏ bên dưới thì gắn vào góc ảnh)
        if (NrDrill.unitOf(this.bm, s.id)) NrDrillUI.iconButton(r, "res/nr_drill_fight_up.png", "res/nr_drill_fight_down.png", 124, 128, 50, function() { self.back = s; NrDrill.startRun(self.bm, s.id, NrDrill.ownTalent(s.id)); self.drawRun(); });
        if (ask) return this.buttons(r, NR_T("Về câu hỏi"), function() { self.drawAsk(ask); }, shown && function() { self.cast(s); });
        var last = this.at >= this.nSee - 1, watch = this.d.watch;
        this.buttons(r, last && watch ? NR_T("Xong") : last ? NR_T("Vào câu hỏi") : NR_T("Tiếp"), function() { self.next(); }, shown && function() { self.cast(s); });
        // góc trên phải: xem riêng một tướng thì đóng, trong bài thì bỏ qua phần xem
        if (watch) NrDrillUI.iconButton(r, UiRes.button_close_up, UiRes.button_close_down, W - 40, 212, 68, function() { self.finish(); });
        else if (!last) NrDrillUI.iconButton(r, "res/nr_drill_skip_up.png", "res/nr_drill_skip_down.png", W - 46, 208, 54, function() { self.skip(); });
    },
    // Đánh thử: hàng trên là các lượt đã ra (chạm để đọc lại), dưới là giải thích chiêu của lượt đang chọn
    drawRun: function() {
        var self = this, bm = this.bm, run = bm.nrDrill.run, off = this.off = this.stripOff(), r = this.frame(), W = this.W, w = W - 382, id = run.id, now = run.list[run.view], i;
        run.dirty = false;
        var head = this.who(r, id, NrDrill.rankName(id));
        if (!run.ult && !run.spent) {
            this.full(head);
            this.pad.add(r, 80, 160, 104, 104, function() {
                if (run.ult || run.spent) return;
                try { SoundManager.playEffect("res/soundeffect/cast_skill.mp3"); } catch (e) { /* thiếu tiếng thì thôi */ }
                run.ult = run.dirty = true;
                run.play = -1;
                run.go = run.wait;
            });
        }
        if (NrDrill.count(id) > 5 && !NrDrill.locked(id, 5)) NrDrillUI.button(r, "blue", run.talent ? NrDrill.label(4 + run.talent) : NR_T("Nội tại"), 80, 46, 104, function() { run.pick = run.talent; run.peek = run.dirty = true; }, 16);
        if (run.peek) return this.drawTalents(r, run, w);
        // hàng lượt vuốt ngang được về tới lượt 1; có lượt mới thì nhảy tới cuối, chạm lượt cũ thì đứng yên chỗ đang xem
        var sv = this.strip = ccui.ScrollView.create(), full = Math.max(w, run.list.length * 78 - 10), left = Math.min(0, w - full);
        sv.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        sv.setTouchEnabled(true);
        sv.setSize(cc.size(w, 80));
        sv.setInnerContainerSize(cc.size(full, 80));
        sv.setPosition(166, 168);
        r.addChild(sv, 1);
        for (i = 0; i < run.list.length; i++) this.tile(sv, run, i);
        sv.getInnerContainer().setPosition(run.follow ? left : Math.max(left, Math.min(0, off)), 0);
        run.follow = false;
        if (now) this.turn(r, id, now, 167, w);
        else NrDrillUI.title(r, NR_T("Vào trận, chuẩn bị ra lượt 1…"), 170, 140, 21, 0);
        // play / pause chung một phím: đang chạy thì hiện pause. Skip: sang ngay lượt kế, bấm được cả lúc chạy lẫn lúc dừng
        var last = function() { run.play = -1; if (run.list.length && run.view !== run.list.length - 1) { run.view = run.list.length - 1; run.follow = true; } run.dirty = true; };
        var pp = run.auto ? "pause" : "play";
        NrDrillUI.iconButton(r, "res/nr_drill_" + pp + "_up.png", "res/nr_drill_" + pp + "_down.png", W - 160, 84, 84, function() {
            run.auto = !run.auto;
            run.go = false;
            if (run.auto) last(); else run.dirty = true;
        });
        NrDrillUI.iconButton(r, "res/nr_drill_skip_up.png", "res/nr_drill_skip_down.png", W - 64, 84, 84, function() { run.go = run.wait; last(); });
        NrDrillUI.iconButton(r, UiRes.button_close_up, UiRes.button_close_down, W - 40, 212, 68, function() { NrDrill.stopRun(bm); self.drawSee(self.back); });
    },
    // đọc hai nội tại ngay trong lúc Đánh thử; chỉ khi đổi mới đánh lại từ lượt 1
    drawTalents: function(r, run, w) {
        var self = this, st = this.stats(run.id);
        [1, 2].forEach(function(n) {
            var i = 4 + n, t = NrDrill.data(run.id, i), top = n === 1 ? 239 : 123, on = run.pick === n, x = 226, ww = w - 56 - 104, h1, tag;
            NrDrillUI.icon(r, run.id, i, 192, top - 26, 46, on);
tag = NrDrill.kind(run.id, i);
            tag = NrDrillUI.label(r, tag === NR_T("Bị động") ? "" : tag, x + ww, top - 4, 15, NR_DRILL_C.dim, 0, 1);
            h1 = NrDrillUI.title(r, NrDrill.label(i) + ": " + String(NrDrill.skill(run.id, i).name).trim(), x, top - 12, 19, 0);
            NrDrillUI.fit(h1, ww - tag.width - 16);
            NrDrillUI.rows(r, NrDrill.rowsOf({ w: t.w, z: t.z, k: t.k, d: t.d, l: t.l, r: t.r }, st, NrDrill.passive(run.id, i)), x, top - 28, ww, 82);
            // ô vuông: tick thì dùng, tick ô này tự bỏ ô kia, bỏ cả hai cũng được
            NrDrillUI.img(r, UiRes.aboard_select, 170 + w - 44, top - 52);
            if (on) NrDrillUI.img(r, "res/nr_drill_tick.png", 170 + w - 40, top - 47);
            self.pad.add(r, 170 + w - 44, top - 52, 104, 108, function() { try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ } run.pick = on ? 0 : n; run.dirty = true; });
        });
        // đóng bảng: có đổi thì đánh lại từ lượt 1, không đổi thì đánh tiếp
        NrDrillUI.iconButton(r, UiRes.button_back_up, UiRes.button_back_down, this.W - 64, 84, 84, function() {
            if (run.pick !== run.talent) { NrDrill.startRun(self.bm, run.id, run.pick).dirty = true; return; }
            run.peek = false;
            run.dirty = true;
        });
    },
    stripOff: function() { return this.strip ? this.strip.getInnerContainer().getPositionX() : this.off || 0; },
    // một ô trong hàng lượt: chạm để đọc lại và diễn lại chiêu của lượt đó
    tile: function(p, run, k) {
        var e = run.list[k], x = 30 + k * 78, on = k === run.view, size = on ? 56 : 46, at = NrDrill.slotOf(run.id, e.id), t = NR_DRILL_TURN[e.id], b;
        if (at >= 0) NrDrillUI.icon(p, run.id, at, x, 46, size, on);
        else if (!t || !t.n) NrDrillUI.normalIcon(p, x, 46, size, on);
        else {
            // chiêu phụ: icon chiêu gốc phủ tối
            var z = size - 5, dark = cc.LayerColor.create(cc.color(8, 18, 40, 150), z, z);
            NrDrillUI.icon(p, run.id, t.n - 1, x, 46, size, on);
            dark.setPosition(x - z / 2, 46 - z / 2);
            p.addChild(dark, 2);
            NrDrillUI.center(p, NR_T("Phụ"), x, 46, 17, on ? NR_DRILL_C.gold : NR_DRILL_C.text).setLocalZOrder(4);
        }
        NrDrillUI.center(p, NR_T("Lượt ") + e.turn, x, 12, 14, on ? NR_DRILL_C.gold : NR_DRILL_C.dim);
        // vùng chạm trong suốt. Vẽ lại ở khung hình sau (dirty), không xoá ô ngay giữa lúc nó đang xử lý chạm
        b = NumUnit.initButtonUI("#item_frame_3.png", "#item_frame_3.png", function() { run.view = run.play = k; run.auto = run.go = false; run.dirty = true; }, this);
        b.setPosition(x, 40);
        b.setScale(0.76);
        b.setOpacity(0);
        p.addChild(b, 5);
    },
    turn: function(r, id, e, top, w) {
        var i = NrDrill.slotOf(id, e.id), t = i >= 0 ? NrDrill.data(id, i) : NR_DRILL_TURN[e.id], x = 170, st = this.stats(id), name, tag, rows;
        if (!t) t = { n: 0, k: "", w: "", z: "", d: [], l: [] };
        name = i >= 0 ? NrDrill.label(i) + ": " + String(NrDrill.skill(id, i).name).trim() : t.n ? NR_T("Chiêu phụ, kèm theo chiêu ") + t.n : NR_T("Đòn đánh thường");
        tag = (t.k ? (t.k === "v" ? NR_T("Sát thương vật lý") : t.k === "c" ? NR_T("Sát thương chakra") : NR_T("Vật lý và chakra")) : "") + (t.n ? (t.k ? "  |  " : "") + NR_T("Mở ở ") + (t.g > 12 || !t.g ? NrDrill.gate(t.g) : NrDrill.rank(t.g)) : "");
        rows = NR_DRILL_HIDE[id] && e.id == id ? NR_DRILL_HIDE[id].map(function(h) { return [h[0], h[1].charAt(0).toUpperCase() + h[1].slice(1)]; }) : NrDrill.rowsOf({ w: t.w, z: t.z, k: t.k, d: t.d, l: t.l, r: t.r }, st, false);     // không kèm các mốc mở thêm cho đỡ dài
        var h1 = NrDrillUI.title(r, NR_T("Lượt ") + e.turn + ". " + name + (NR_DRILL_HIDE[id] && e.id == id ? NR_T(", ngẫu nhiên 1 trong 3") : ""), x, top - 12, 21, 0);
        tag = NrDrillUI.label(r, tag, x + w, top - 12, 16, NR_DRILL_C[t.k === "v" ? "phy" : t.k === "c" ? "mag" : t.k ? "mix" : "dim"], 0, 1);
        NrDrillUI.fit(h1, w - tag.width - 20);
        NrDrillUI.rows(r, rows, x, top - 32, w, top - 44);
    },
    drawAsk: function(s) {
        NrDrill.q = s.q || 17;
        var i, r = this.frame(), W = this.W, left = NR_T("Còn ") + (this.steps.length - this.at) + NR_T(" câu"), x0 = 170, w0 = W - x0 - 24, self = this;
        s.btn = [];
        if (s.k === "what") {
            this.cast(s);
            this.who(r, s.id, (this.d.review.indexOf(s.id) >= 0 ? NR_T("Ôn lại. ") : "") + left);
            NrDrillUI.button(r, "blue", NR_T("Xem lại skill"), W - 88, 216, 104, function() { self.peek(s); }, 14);
            // diễn lại đúng chiêu đang hỏi trên sân, không mở mô tả. Câu "của ai" không có nút này vì diễn là lộ tướng
            NrDrillUI.iconButton(r, UiRes.button_replay_up, UiRes.button_replay_down, W - 176, 217, 54, function() { self.cast(s); });
            NrDrillUI.icon(r, s.id, s.i, x0 + 22, 220, 48, true);
            NrDrillUI.fit(NrDrillUI.title(r, NrDrill.label(s.i) + (s.q ? " (" + NrDrill.rankName(s.id) + ")" : "") + ": " + String(NrDrill.skill(s.id, s.i).name).trim() + NR_T(". Chiêu này làm gì?"), x0 + 56, 220, 22, 0), w0 - 242);
            for (i = 0; i < 3; i++) this.option(r, s, i, x0 + w0 / 2, 162 - i * 58, w0, 54);
            for (i = 0; i < 3; i++) {
                NrDrillUI.title(s.btn[i], "ABC".charAt(i), 26, 27, 22);
                for (var z = 18, l = null; !l || l.getContentSize().height > 46 && z > 12; z--) { if (l) l.removeFromParent(true); l = NrDrillUI.label(s.btn[i], s.opts[i].s, 52, 27, z, null, w0 - 70, 0); }
            }
            return;
        }
        this.bm.nrDrill.want = null;
        NrDrillUI.title(r, NR_T("Đây là chiêu của ai?"), W / 2, 226, 23);
        NrDrillUI.fit(NrDrillUI.label(r, left, 28, 226, 15, NR_DRILL_C.dim, 0, 0), 200);
        NrDrillUI.button(r, "blue", NR_T("Xem lại skill"), W - 88, 216, 104, function() { self.peek(s); }, 14);
        NrDrillUI.center(r, NrDrill.label(s.i) + ": " + NrDrill.text(s.id, s.i), W / 2, 188, 18, null, W - 60);
        var w = (W - 48) / 4;
        for (i = 0; i < 4; i++) {
            this.option(r, s, i, 24 + w * (i + 0.5), 88, w - 10, 136);
            NrDrillUI.head(s.btn[i], s.opts[i].h, (w - 10) / 2, 78, 96, NrDrillUI.QUALITY);
            NrDrillUI.fit(NrDrillUI.center(s.btn[i], NrDrill.name(s.opts[i].h), (w - 10) / 2, 16, 17), w - 20);
        }
    },
    option: function(r, s, i, x, y, w, h) {
        var self = this;
        s.btn[i] = NrDrillUI.pane(r, x, y, w, h);
        this.pad.add(r, x, y, w, h, function() { self.answer(s, i); });
    },
    answer: function(s, i) {
        var self = this, ok = !!s.opts[i].ok, r;
        if (!ok) {
            this.miss[s.id] = 1;
            // hỏi lại ở cuối, đổi thứ tự đáp án
            this.steps.push({ k: s.k, id: s.id, i: s.i, q: s.q, opts: NrDrillQuiz.shuffle(s.opts.slice(0)) });
        }
        NrDrill.q = s.q || 17;
        this.cast(s);
        r = this.frame();
        this.who(r, s.id, ok ? NR_T("Đúng") : NR_T("Chưa đúng"), ok ? 0 : 1);
        if (s.q) NrDrillUI.center(r, NrDrill.rankName(s.id), 80, 38, 17, NR_DRILL_C.gold);
        NrDrillUI.img(r, ok ? "#icon_choosed.png" : "#button_close_up.png", 126, 200, ok ? 0.8 : 0.5, 2);
        NrDrillUI.fit(NrDrillUI.label(r, ok ? NR_T("Đúng rồi.") : NR_T("Chưa đúng, lát nữa hỏi lại. Bạn chọn: ") + (s.k === "who" ? NrDrill.name(s.opts[i].h) : s.opts[i].s), 170, 226, 17, ok ? NR_DRILL_C.ok : NR_DRILL_C.bad, 0, 0), this.W - 194);
        this.detail(r, s.id, s.i, 204);
        this.buttons(r, NR_T("Tiếp"), function() { self.next(); }, NrDrill.canShow(s.id, s.i) && function() { self.cast(s); });
    },
    say: function(m) { var r = this.frame(); NrDrillUI.center(r, m, this.W / 2, 150, 22, NR_DRILL_C.gold, this.W - 80); return r; },
    finish: function() {
        var self = this, d = this.d, res = {}, i;
        this.bm.nrDrill.want = null;
        if (d.watch) return this.leave();
        for (i = 0; i < this.quiz.length; i++) res[this.quiz[i].id] = this.miss[this.quiz[i].id] ? 0 : 1;
        this.say(NR_T("Đang lưu…"));
        NrDrill.call(this, "SkillDrillAnswers", [JSON.stringify(res)], function() { NrDrill.sit = d.sit; self.leave(); }, function(m) {
            NrDrillUI.button(self.say(m), "mid", NR_T("Thử lại"), self.W / 2, 80, 190, function() { self.finish(); });
        });
    },
    leave: function() {
        this.say(NR_T("Đang về…"));
        NrDrill.goMain();
        try { BattleManager.shared().quit(); } catch (e) { cc.log("drill quit: " + e); }
    }
});

// ---------------------------------------------------------------- màn chính của Luyện Skill: khung cửa sổ như màn đấu trường
var NrDrillView = BaseLayer.extend({
    ctor: function() { this.tab = NrDrill.tab || 0; this._super(); },
    // BaseLayer xoá mọi ảnh nạp ở đây khi đóng màn. Không thêm ảnh của res_main (vd. NinjaMain) trừ atlas có trong NrResKeep.LIST:
    // màn chính đang dùng chung, xoá là "Ninja của tôi" mất khung nền
    addRes: function() { this._super([res.Fight_map_main_plist, res.Fight_map_main_png, res.Pvp_plist, res.Pvp_png]); },
    initLayer: function() {
        this._super();
        var f = NrDrill.last, sit = NrDrill.sit;
        NrDrill.last = NrDrill.sit = null;
        if (f) this.drawResult(f); else if (sit) this.drawSit(sit); else this.load();
    },
    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    },
    close: function() { this.removeFromParent(true); },
    // cửa sổ 950 x 550 (Map_fightgo_bg), màn hẹp thì thu nhỏ; side: chừa chỗ cho tab bên phải
    frame: function(title, side) {
        if (this.root) this.root.removeFromParent(true);
        if (this.pad) this.pad.clear(); else this.pad = new NrDrillPad(this);
        var r = this.root = new cc.Node(), k = Math.min(1, (WINSIZE.width - 20) / (side ? 1090 : 960)), self = this;
        r.setPosition(WINSIZE.width / 2 - (side ? 55 * k : 0), WINSIZE.height / 2 - 22);
        r.setScale(k);
        this.addChild(r);
        var bg = this.win = NrDrillUI.img(r, MapRes.Map_fightgo_bg, 0, 0);
        NumUnit.initScale9Sprite(475, 520, 560, 46, bg, 7);
        NrDrillUI.title(bg, title, 475, 521, 28);
        NumUnit.initBtnClose(930, 530, bg, function() { self.close(); }, 5, this);
        return bg;
    },
    say: function(m, retry) {
        var bg = this.frame(NR_T("LUYỆN SKILL"));
        NrDrillUI.center(bg, m, 475, 300, 22, null, 800);
        if (retry) NrDrillUI.button(bg, "mid", NR_T("Thử lại"), 475, 210, 190, retry);
    },
    load: function() {
        var self = this;
        this.say(NR_T("Đang tải…"));
        NrDrill.call(this, "SkillDrillInfo", [], function(d) { self.drawHome(d); }, function(m) { self.say(m, function() { self.load(); }); });
    },
    // id: chỉ xem một tướng; pick: học các tướng này thay cho bài xếp sẵn
    start: function(id, pick) {
        var self = this;
        NrDrill.call(this, "SkillDrillStart", id ? [id] : pick ? [0, JSON.stringify(pick)] : [], function(d) { NrDrill.runStage(d); }, function(m) { self.say(m, function() { self.load(); }); });
    },
    drawHome: function(d) {
        var self = this, bg = this.frame(NR_T("LUYỆN SKILL"), true), i, b = d.next.review, a = this.picks(d), mine = a !== d.next.learn, busy = this.picking;
        // trái: bài tiếp theo + tiến độ
        var p = NrDrillUI.pane(bg, 163, 254, 290, 470), row = function(ids, x0, dx, y, size) {
            for (var k = 0; k < ids.length; k++) {
                NrDrillUI.head(p, ids[k], x0 + k * dx, y, size, d.lv[ids[k]] === undefined ? 5 : 10);
                NrDrillUI.fit(NrDrillUI.center(p, NrDrill.name(ids[k]), x0 + k * dx, y - size / 2 - 11, 14), dx - 4);
            }
        };
        if (mine) b = d.due.filter(function(id) { return a.indexOf(id) < 0; }).slice(0, a.length || d.next.learn.length ? 2 : 5);
        NrDrillUI.title(p, a.length || busy ? NR_T("Bài mới") : NR_T("Bài ôn"), 145, 444, 23);
        row(a, 55, 90, 380, 80);
        // 3 ô của bài mới: chạm ảnh thì bỏ tướng đó ra, chạm ô trống thì chọn tướng ở danh sách bên phải
        for (i = 0; i < 3; i++) (function(k) {
            var x = 55 + k * 90;
            if (k < a.length) NrDrillUI.img(p, UiRes.button_close_up, x + 34, 414, 0.36, 3);
            else {
                NrDrillUI.img(p, "#head_quality_" + (busy ? 14 : 1) + ".png", x, 380, 80 / 114, 1);
                NrDrillUI.center(p, "+", x, 380, 44, busy ? NR_DRILL_C.gold : NR_DRILL_C.dim);
            }
            self.pad.add(p, x, 380, 88, 88, function() {
                var l = a.slice(0);
                try { SoundManager.playEffect(res.sndBtnBack); } catch (e) { /* thiếu tiếng thì thôi */ }
                if (k < l.length) l.splice(k, 1);
                self.picking = k < a.length || !busy;
                self.pick = l;
                self.redraw(d);
            });
        })(i);
        if (b.length > 3) row(b, 37, 54, 274, 46);
        else if (b.length) { NrDrillUI.label(p, NR_T("Ôn thêm"), 14, 274, 16, NR_DRILL_C.dim, 0, 0); row(b, 140, 90, 274, 66); }
        else NrDrillUI.center(p, NR_T("Chạm ảnh để đổi tướng"), 145, 272, 16, NR_DRILL_C.dim, 250);
        NrDrillUI.label(p, NR_T("Đã thuộc"), 20, 204, 17, null, 0, 0);
        NrDrillUI.label(p, d.known + "/" + d.ids.length, 270, 204, 17, NR_DRILL_C.gold, 0, 1);
        NrDrillUI.img(p, resPlist.progressbar_exp_baseboard, 145, 178, 1.04);
        var bar = cc.ProgressTimer.create(cc.Sprite.create(resPlist.progressbar_exp));
        bar.setType(cc.ProgressTimer.TYPE_BAR);
        bar.midPoint = cc.p(0, 0.5);
        bar.barChangeRate = cc.p(1, 0);
        bar.setPercentage(d.known * 100 / d.ids.length);
        bar.setPosition(145, 178);
        bar.setScale(1.04);
        p.addChild(bar, 1);
        NrDrillUI.label(p, NR_T("Cần ôn hôm nay"), 20, 142, 17, null, 0, 0);
        NrDrillUI.label(p, d.due.length + NR_T(" tướng"), 270, 142, 17, NR_DRILL_C.gold, 0, 1);
        NrDrillUI.label(p, NR_T("Tình huống đã thắng"), 20, 114, 17, null, 0, 0);
        NrDrillUI.label(p, d.won + "/" + d.sits, 270, 114, 17, NR_DRILL_C.gold, 0, 1);
        NrDrillUI.button(p, "big", NR_T("BẮT ĐẦU"), 145, 50, 262, function() { if (a.length || !d.next.learn.length) self.start(0, mine && a.length ? a : null); }, 26);
        // phải: danh sách tướng cuộn được
        NrDrillUI.pane(bg, 625, 254, 614, 470);
        var tabs = [[NR_T("Tướng cũ"), d.ids.slice(0, d.fam)], [NR_T("Tướng mới"), d.ids.slice(d.fam)], [NR_T("Cần ôn"), d.due]], list = tabs[this.tab][1], N = 6, cw = 98, ch = 112;
        var sv = this.sv = ccui.ScrollView.create(), H = 420, inner = Math.max(H, Math.ceil(list.length / N) * ch + 6);
        sv.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sv.setTouchEnabled(true);
        sv.setSize(cc.size(N * cw + 8, H));
        sv.setInnerContainerSize(cc.size(N * cw + 8, inner));
        sv.setPosition(cc.p(327, 60));
        bg.addChild(sv, 1);
        for (i = 0; i < list.length; i++) this.cell(sv, d, list[i], a, 4 + (i % N + 0.5) * cw, inner - 46 - Math.floor(i / N) * ch);
        if (this.scroll !== undefined && inner > H) sv.getInnerContainer().setPosition(0, Math.max(H - inner, Math.min(0, this.scroll)));
        this.scroll = undefined;
        if (!list.length) NrDrillUI.center(bg, NR_T("Chưa có tướng nào cần ôn."), 625, 280, 20, NR_DRILL_C.dim);
        NrDrillUI.fit(NrDrillUI.center(bg, busy ? NR_T("Chạm tướng để thêm vào bài") : NR_T("Chạm một tướng để xem từng chiêu.  Khung vàng: đã thuộc.  Tím: đang học.  Chấm đỏ: cần ôn."), 625, 40, busy ? 18 : 15, busy ? NR_DRILL_C.gold : NR_DRILL_C.dim), 596);
        for (i = 0; i < 3; i++) (function(k) {
            var on = k === self.tab, t = NumUnit.initButtonUI(on ? UiRes.tap_down : UiRes.tap_up, UiRes.tap_down, function() { if (self.tab !== k) { NrDrill.tab = self.tab = k; self.drawHome(d); } }, self);
            t.setPosition(475 + 52, 550 / 2 - 90 - k * 82);
            self.root.addChild(t, on ? 1 : -1);
            var l = NumUnit[on ? "initLabelBlue" : "initLabelBlack"](475 + 76, 550 / 2 - 90 - k * 82, self.root, 20, tabs[k][0]);
            l.setLocalZOrder(2);
            NrDrillUI.fit(l, 76);
        })(i);
    },
    // tướng của bài mới: tự chọn; chưa chọn thì ở tab Tướng mới gợi ý 3 tướng mới chưa học, còn lại theo bài xếp sẵn
    picks: function(d) {
        if (this.pick) return this.pick;
        var l = this.tab === 1 ? d.ids.slice(d.fam).filter(function(id) { return d.lv[id] === undefined; }).slice(0, 3) : [];
        return l.length ? l : d.next.learn;
    },
    // vẽ lại ở khung hình sau (không xoá ô ngay giữa lúc nó đang xử lý chạm), danh sách đứng yên chỗ đang cuộn
    redraw: function(d) {
        this.scroll = this.sv.getInnerContainer().getPositionY();
        this.scheduleOnce(function() { this.drawHome(d); }, 0);
    },
    // chạm: đang chọn tướng cho bài thì thêm vào / bỏ ra, đủ 3 thì thôi chọn; bình thường thì xem chiêu
    tap: function(d, id, a) {
        var l = a.slice(0), k = l.indexOf(id);
        if (!this.picking) { this.start(id); return; }
        if (k >= 0) l.splice(k, 1); else if (l.length < 3) l.push(id);
        this.pick = l;
        this.picking = l.length < 3;
        this.redraw(d);
    },
    cell: function(sv, d, id, a, x, y) {
        var self = this, lv = d.lv[id], hn = NrDrillUI.headName(id), n = NumUnit.initButtonUI(hn, hn, function() { self.tap(d, id, a); }, this);
        n.setPosition(x, y);
        n.setScale(0.78);
        sv.addChild(n);
        NrDrillUI.img(n, "#head_quality_" + (lv === undefined ? 1 : lv >= 2 ? 14 : 10) + ".png", 50, 50);
        NrDrillUI.fit(NrDrillUI.center(n, NrDrill.name(id), 50, -20, 18), 120);
        if (lv >= 2) NrDrillUI.img(n, MapRes.icon_choosed, 88, 20, 0.7, 1);
        if (this.picking && a.indexOf(id) >= 0) NrDrillUI.img(n, "res/nr_drill_tick.png", 50, 50, 0.9, 1);
        if (d.due.indexOf(id) >= 0) NrDrillUI.img(n, UiRes.icon_red, 98, 98, 1.1, 1);
    },
    // bước 3: chọn 1 trong 4 tướng cho tình huống
    drawSit: function(sit) {
        var self = this, bg = this.frame(NR_T("DÙNG ĐÚNG NGƯỜI")), i;
        NrDrillUI.center(bg, NR_T("Chọn 1 tướng vào đội để thắng trận này"), 475, 466, 19, null, 890);
        var team = function(ids, x, name, color) {
            NrDrillUI.center(bg, name, x, 418, 17, color);
            for (var k = 0; k < ids.length; k++) {
                var hx = x + (k - (ids.length - 1) / 2) * 76;
                NrDrillUI.head(bg, ids[k], hx, 374, 62, NrDrillUI.QUALITY);
                NrDrillUI.fit(NrDrillUI.center(bg, NrDrill.name(ids[k]), hx, 334, 12), 74);
            }
        };
        team(sit.mates, 235, NR_T("Đội bạn đã có"), NR_DRILL_C.ok);
        team(sit.foes, 715, NR_T("Địch"), NR_DRILL_C.bad);
        NrDrillUI.img(bg, resPlist.pvp_vs, 475, 378, 0.8);
        for (i = 0; i < sit.opts.length; i++) (function(id, k) {
            var c = NrDrillUI.nine(bg, 130 + k * 230, 170, 218, 292, "pvp_foe_floor.png", cc.rect(20, 20, 183, 278));
            NrDrillUI.head(c, id, 109, 200, 124, NrDrillUI.QUALITY);
            NrDrillUI.fit(NrDrillUI.center(c, NrDrill.name(id), 109, 110, 21), 200);
            NrDrillUI.button(c, "small", NR_T("Chọn"), 109, 48, 136, function() {
                if (self._nrBusy) return;
                NrDrillUI.img(c, MapRes.icon_choosed, 180, 250, 1, 3);
                Loading.add();
                NrDrill.call(self, "SkillDrillFight", [sit.id, id], function(f) {
                    Loading.remove();
                    NrDrill.last = f;
                    NrDrill._back = true;
                    try { MAINSCENE.currentViewStatus = null; } catch (e) { /* màn chính tự đặt lại */ }
                    if (f.fight_data) NR_PlayReplay(f.fight_data, f); else NR_LocalBattle(f);
                }, function(m) { Loading.remove(); NumUnit.prompts(m); });
            });
        })(sit.opts[i], i);
    },
    // sau trận bước 3
    drawResult: function(f) {
        var self = this, right = f.pick === f.answer, i, bg = this.frame(NR_T("KẾT QUẢ"));      // chọn sai: server không gửi đáp án
        NrDrillUI.img(bg, f.isWin ? resPlist.pvp_icon_win : resPlist.pvp_icon_lose, 66, 448, 1.1);
        NrDrillUI.fit(NrDrillUI.label(bg, right ? NR_T("Bạn chọn đúng: ") + NrDrill.name(f.answer) : NrDrill.name(f.pick) + NR_T(" chưa hợp với trận này"), 120, 470, 22, right ? NR_DRILL_C.ok : NR_DRILL_C.bad, 0, 0), 800);
        if (right) NrDrillUI.label(bg, f.why, 120, 452, 17, null, 800, 0, 1);
        else {
            var p = NrDrillUI.pane(bg, 475, 262, 900, 190);
            NrDrillUI.head(p, f.pick, 110, 110, 124, NrDrillUI.QUALITY);
            NrDrillUI.fit(NrDrillUI.center(p, NrDrill.name(f.pick), 110, 28, 19, NR_DRILL_C.gold), 200);
            NrDrillUI.label(p, f.notes[f.pick], 230, 95, 21, null, 640, 0);
        }
        for (i = 0; right && i < f.sit.opts.length; i++) {
            var id = f.sit.opts[i], y = 352 - i * 74, c = NrDrillUI.pane(bg, 475, y, 900, 70);
            NrDrillUI.head(c, id, 42, 35, 62, id === f.answer ? NrDrillUI.QUALITY : 1);
            NrDrillUI.fit(NrDrillUI.label(c, NrDrill.name(id), 84, 35, 18, id === f.answer ? NR_DRILL_C.ok : id === f.pick ? NR_DRILL_C.bad : NR_DRILL_C.gold, 0, 0), 170);
            NrDrillUI.label(c, f.notes[id], 266, 35, 16, null, 570, 0);
            if (id === f.answer) NrDrillUI.img(c, MapRes.icon_choosed, 868, 36, 0.8);
        }
        NrDrillUI.button(bg, "mid", right ? NR_T("Thử tướng khác") : NR_T("Chọn lại"), 330, 48, 210, function() { self.drawSit(f.sit); }, 21);
        NrDrillUI.button(bg, "mid", NR_T("Về danh sách"), 620, 48, 210, function() { self.load(); }, 21);
    }
});
