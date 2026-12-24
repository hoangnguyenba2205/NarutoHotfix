/**
 * Created with JetBrains WebStorm.
 * User: A2XM
 * Date: 14-5-20
 * Time: 上午10:55
 *
 *  战斗动作生成器
 *
 */


var LOCUSSPEED = 1800;                     //飞行道具飞行速度
var STIFFTIME = 300;                        //受击硬直时间
var PUSHSTIFFTIME = 800;                    //击退、击飞、牵引硬直时间
var DRAGDISTANCE = 50;                      //牵引至目标的最近距离
var NEWUNITIDBEGIN = 100000000000;          //召唤或者复活增加的ID值
var NEWUNITIHTZS = 20000000000;             //复活敌方需要额外增加的id;


// [Ninja Rebirth] ADR 0048: chiêu phụ kích cùng lúc chiêu chính (chiêu chính hết ô biến) — đi qua đường tính hiệu ứng thường của chiêu phụ.
// self = true: lên bản thân người ra chiêu; false: lên đúng mục tiêu của chiêu chính.
var NR_LINK_SKILL = {
    20443: { id: 20446, self: true },    // Raikage IV Lôi Hộ Thể: +3 tốc 15s
    20471: { id: 20478, self: true },    // Danzo Izanagi: công vật lý 220 + 20/cấp
    30471: { id: 30478, self: true },    // Danzo 1+ Izanagi+ (2026-11-15): công vật lý 2000 cố định 12s
    20383: { id: 20389, self: false },   // Pain Chibaku Tensei: kẻ bị nhốt nhận thêm 10% sát thương chakra
    30383: { id: 30389, self: false },   // + Pain 3+: nhận thêm 15% ST chakra, −50 chakra (2026-11-15)
    30419: { id: 30410, self: false, once: true },   // + Sarutobi 5+: kẻ bị nhốt nhận thêm 15% ST, −100% hồi máu 7s (K1)
    30175: { id: 30179, self: false },   // Killer Bee 5+ Bijudama+: kết liễu mục tiêu dưới 15% máu (2026-11-14)
    // 2026-11-15 đợt 9 tướng: chiêu nhiều đòn -> tách hiệu ứng phụ thành chiêu phụ không cộng dồn (once), đẩy lùi có xác suất (chance)
    // 2026-11-15 đợt 10 tướng (Neji, Chouji, Ino, Shikamaru, Sai, Sasuke, Sakura, Naruto, Kushina, Hokage IV)
    // 2026-11-15 đợt 11 phần 1 (Tayuya, Asuma, Terumi Mei, Oonoki, Raikage IV, Madara, Itachi, Hokage II)
    30591: { id: 30599, self: false, once: true },   // Tayuya 1+: −2500 thủ VL 5s
    30435: { id: 30438, self: false, once: true },   // Oonoki 5+: nhận thêm 10% ST 6s
    30463: { id: 30468, self: false, once: true },   // Hokage II 3+: trừ 50 chakra
    30443: { id: 20446, self: true },   // Raikage IV 3+: +3 tốc 15s như bản gốc (R1)
    30225: { id: 30229, self: false, once: true, powerBelow: 50 },   // Neji 5+: mục tiêu dưới 50 chakra -> câm 5s
    30215: { id: 30218, self: false },   // Chouji 5+: kết liễu dưới 10% máu
    30391: { id: 30399, self: false, once: true },   // Ino 1+: −1000 thủ chakra 5s (T5)
    30393: { id: 30398, self: false, once: true },   // Ino 3+: đồng đội được hồi +1 tốc 5s
    30305: { id: 30309, self: false, once: true },   // Sai 5+: trừ 30 chakra
    30033: { id: 30039, self: false, once: true },   // Sasuke 3+: giảm 100% hiệu quả trị liệu 5s
    10032: { id: 30037, self: false, once: true },   // Sasuke 5+ (đòn Susanoo+): −10% thủ VL 3s
    30045: { id: 30049, self: false, lowAlly: true },   // Sakura 5+: đồng đội máu thấp nhất bất tử 2s (U1)
    30025: { id: 30029, self: true },   // Naruto 5+: +50% bạo kích 3s
    30495: { id: 30499, self: false },   // Kushina 5+: −5% công VL + công chakra đến hết trận, cộng dồn
    30013: { id: 30019, self: false, once: true },   // Hokage IV 3+: −20% thủ VL 3s
    30015: { id: 30018, self: false, once: true },   // Hokage IV 5+: −30% thủ chakra 2s + kết liễu dưới 10% máu
    30243: { id: 30249, self: false, once: true },   // Kankuro 3+ Rối Quạ+: nhận thêm 20% ST VL + chakra 10s
    30245: { id: 30248, self: false, once: true },   // Kankuro 5+: −2 tốc 7s
    30265: { id: 30269, self: false, chance: 30 },   // Temari 5+ Kirikiri Mai+: 30% đẩy lùi
    30095: { id: 30098, self: false, once: true },   // Gaara 5+: trừ 15 chakra
    30273: { id: 30279, self: false, once: true },   // Kiba 3+ Shikyaku+: −20% thủ VL 5s
    30073: { id: 30079, self: false, once: true },   // Rock Lee 3+ Lí Liên Hoa+: −20% thủ VL 3s
    30256: { id: 30259, self: false, chance: 30 },   // Tenten 1+ (bản thức tỉnh 16 đòn): 30% đẩy lùi
    30316: { id: 30319, self: false, once: true },   // Deidara 5+ C4+: −20% tốc 5s, không cộng dồn (chiêu 10 đòn — tách chiêu phụ để không trừ mỗi đòn) (2026-11-15)
    30333: { id: 30339, self: false, once: true },   // Kakuzu 3+ Lôi Giáng+: −20% thủ VL + thủ chakra 3s, không cộng dồn (G2 2026-11-15)
    30326: { id: 30329, self: false, rndAlly: true, chance: 35 },   // Hidan 5+ Sew+: 35% — 1 đồng đội ngẫu nhiên hồi 50 chakra + 50% máu tối đa (2026-11-15)
    30116: { id: 30119, self: false },   // Orochimaru 5+ Ku no Tachi+: −10% thủ VL đến hết trận, có cộng dồn (2026-11-15)
    30135: { id: 30139, self: false, rndAlly: true },   // Tsunade 5+ Âm Ấn+: giải trừ hiệu ứng bất lợi 1 đồng đội ngẫu nhiên, trừ bản thân (R1 2026-11-15)
    30055: { id: 30059, self: false },   // Kakashi 5+ Rairiki+: kết liễu mục tiêu dưới 15% máu (2026-11-15)
    30426: { id: 30429, self: false },   // Konohamaru 5+ Choodama Rasengan+: kết liễu mục tiêu dưới 10% máu (2026-11-15)
    // Hanzo 1+ / 3+ / 5+: −5% thủ VL + −5% thủ chakra đến hết trận; có cộng dồn — mỗi lần ra chiêu trúng một mục tiêu thêm 1 lớp
    // (người dùng chọn S1 2026-11-15, thay G2 "không cộng dồn" 2026-11-14)
    30481: { id: 30487, self: false },
    30483: { id: 30488, self: false },
    30485: { id: 30489, self: false },
    30406: { id: 30409, self: false, once: true },   // Gai 5+ Sekizo+: −20% thủ VL 5s, không cộng dồn (người dùng chọn G2 2026-11-15)
    30185: { id: 30189, self: false, once: true }    // Iruka 5+ Isshi Tojin+: −20% thủ VL + −20% thủ chakra 7s, không cộng dồn (người dùng chọn G2 2026-11-15)
};

// [Ninja Rebirth] Suigetsu 4+ (người dùng chọn K1 2026-11-14): chiêu "mỗi lần hạ địch +công VL" cộng thêm tỷ lệ chí mạng vật lý mỗi tầng.
// Giá trị = var_<ô>_base của chiêu (ô đó là hiệu ứng 59 chí mạng = tầng có sẵn đầu trận); mỗi lần hạ địch cộng vào unit.nrKillCrit.
var NR_KILL_CRIT = { 30344: 3 };
// [Ninja Rebirth] Suigetsu 5+ (người dùng chọn H1 2026-11-14): hiệu ứng hồi máu (21) tính bằng máu tối đa của người ra chiêu × giá trị.
// + Tsunade 5+ Âm Ấn+ 30135: hồi 70% máu tối đa của chính Tsunade (người dùng chọn TS1 2026-11-15); + Âm Ấn 20135 như chữ và như 30135 (người dùng chọn T1 2026-11-16)
var NR_HEAL_MAXHP = { 30345: true, 30135: true, 20135: true };
// [Ninja Rebirth] R4 (2026-11-16, phương án B): trúng chiêu -> gỡ vô địch (e64) + bất tử, không nhận lại vô địch (13) / bất tử (33, kể cả bị động) trong N ms
var NR_NO_IMMUNE = { 31061: 8000 };
function nrNoImm(u, tp) { return !!(u && u._nrNoImm && tp < u._nrNoImm); }
// [Ninja Rebirth] Gai 1+ Bát Môn+ (người dùng chọn R1 2026-11-15): buff không cộng dồn — ra lại khi còn buff thì gỡ buff cũ của cùng chiêu (làm mới thời gian).
var NR_REFRESH_BUFF = { 30401: true, 30081: true,   // + Hinata 1+ Shugo 64 Thức+: +50% công VL đồng đội được bảo vệ, không cộng dồn (2026-11-15)
    // Danzo Izanagi (+ chiêu phụ công VL 20478 / 30478), Karin Kagura Houjin, Iruka Khích Lệ Tiểu Đội — bản thường và 1+ không cộng dồn (2026-11-28, ADR 0086)
    20471: true, 20478: true, 30471: true, 30478: true, 20351: true, 30351: true, 20181: true, 30181: true };
// [Ninja Rebirth] Deidara 4+ N.Thuật Thăng Hoa+ 30314 (người dùng chọn K1 2026-11-15): mỗi lần người có 30314 kết liễu một mục tiêu,
// chiêu 1 (30311 / bản tự nổ 30315) +0.2 hệ số sát thương (cộng điểm %), cộng dồn đến hết trận.
var NR_KILL_ULT = { need: 30314, add: 0.2, skills: { 30311: true, 30315: true } };
function NR_onKill(actor, target) {
    if (!target || target._nrKillCounted) return;
    target._nrKillCounted = true;
    if (actor && actor.findSkillByConfigId && actor.findSkillByConfigId(NR_KILL_ULT.need)) actor._nrUltBonus = (actor._nrUltBonus || 0) + NR_KILL_ULT.add;
}
// [Ninja Rebirth] Kisame 5+ (người dùng chọn X1 2026-11-15): lần tung do máu dưới 20% (BattleAI NR_LOWHP_CAST) không bị ngắt — cùng lượt (round) đó.
var NR_NOBREAK_ROUND = { 30295: true };
// [Ninja Rebirth] Hinata 3+ Soushiken+ (người dùng chọn H1 2026-11-15): sát thương riêng của hiệu ứng 43 = tỷ lệ × máu tối đa của MỤC TIÊU (thay vì theo chakra Hinata)
var NR_43_TGTMAXHP = { 30083: 0.07 };
// [Ninja Rebirth] Boss Kaguya (NRDuyen.RAID_BOSS — Boss Liên server + Raid bang, 700 triệu máu) kháng hiệu ứng theo % máu (người dùng chọn 2026-12-12):
// sát thương theo % máu mục tiêu (Hinata 3+, Neji 4+) tối đa NR_BOSS_PCT_CAP × công cao nhất của người đánh mỗi cú;
// giảm % máu tối đa và kết liễu không tác dụng. PvP, ải và quái khác giữ nguyên.
var NR_BOSS_PCT_CAP = 2;
function NR_isPctBoss(u) { return !!(u && u.hero && u.hero.config && NRDuyen.RAID_BOSS[u.hero.config.id]); }
function NR_pctHpDmg(actor, target, v) {
    if (!NR_isPctBoss(target)) return v;
    return Math.min(v, NR_BOSS_PCT_CAP * Math.max(Number(actor.hero.physicDmg) || 0, Number(actor.hero.magicDmg) || 0));
}
// [Ninja Rebirth] Kiba 5+ Garoga+ (người dùng chọn R1 2026-11-15): sau khi ra chiêu, % cơ hội hồi chiêu về 0 (thi triển thêm 1 lần ở lượt kế)
var NR_RECAST = { 30275: 25, 30455: 15, 30375: 30, 30388: 30 };   // + Terumi Mei 5+ 15%, Madara 5+ 30%, Pain 5+ 30%
// [Ninja Rebirth] hồi chiêu về 0 sau khi ra chiêu khi người ra chiêu có passive need (T2 2026-11-15): Tenten vượt qua +3 (30255) -> chiêu 2 / 3
var NR_RECAST_IF = { 30257: { need: 30255, chance: 30 }, 30258: { need: 30255, chance: 30 } };   // chance (%): T2 2026-11-17 — trước luôn hồi ngay (Tenten 5+ ra chiêu 3 liên tục)
// [Ninja Rebirth] chiêu chủ động có ô bạo kích (59 / 60) được ghi nhận thành buff — chỉ chiêu trong bảng; 40851 (Shukaku Gaara) / 40861 (Indra) giữ như gốc (không tác dụng)
var NR_ACTIVE_CRIT = { 30029: true };
// [Ninja Rebirth] Jiraiya 5+ Hỏa Gama Yuendan+ (người dùng chọn J1 2026-11-15): mục tiêu trúng chiêu nhận thêm pct sát thương từ CHÍNH người ra chiêu
// trong dur ms (không tính đòn đánh dấu). Nhân ở chỗ tính hệ số khắc hệ / Duyên của ST vật lý và ST chakra / Hỏa.
var NR_SRC_AMP = { 30106: { pct: 0.15, dur: 10000 } };
function NR_srcAmp(actor, target, tp) {
    var f = NR_selfAmp(actor);
    var m = target && target._nrAmp;
    if (!m || m.a !== actor || tp <= m.from || tp > m.until) return f;
    return f * (1 + m.pct);
}
// [Ninja Rebirth] Hidan 3+ Shijihyouketsu+ (người dùng chọn H1 2026-11-15): người có bị động trong bảng gây thêm pct sát thương lên mọi mục tiêu
var NR_SELF_AMP = { 30323: 0.10 };
function NR_selfAmp(u) {
    if (!u || !u.findSkillByConfigId) return 1;
    if (u._nrSelfAmp === undefined) {
        u._nrSelfAmp = 0;
        for (var k in NR_SELF_AMP) if (u.findSkillByConfigId(Number(k))) u._nrSelfAmp += NR_SELF_AMP[k];
    }
    return 1 + u._nrSelfAmp;
}
// [Ninja Rebirth] Hidan 5+ chiêu phụ 30329: hồi máu = % máu tối đa của MỤC TIÊU (khác NR_HEAL_MAXHP lấy máu người ra chiêu)
var NR_HEAL_TGTMAXHP = { 30329: true, 30453: true, 30125: true };   // + Terumi Mei 3+, Itachi 5+ hồi 10% máu tối đa mục tiêu
// kiểu mục tiêu đồng đội (ConfigSkill SKILLARNG_*): toàn đội 10, 1 đồng đội ngẫu nhiên 11, nhiều đồng đội 12, đứng trước 14, yếu nhất 18, trừ bản thân 20
var NR_FRIEND_ARNG = { 10: true, 11: true, 12: true, 14: true, 18: true, 20: true };
// [Ninja Rebirth] chiêu phụ rndAlly: lên 1 đồng đội còn sống ngẫu nhiên (bộ ngẫu nhiên có seed), trừ người ra chiêu; không còn ai thì lên bản thân
// [Ninja Rebirth] chiêu phụ lowAlly: lên đồng đội còn sống có tỷ lệ máu thấp nhất, trừ người ra chiêu (không còn ai thì lên bản thân)
function NR_lowAlly(actor, bm) {
    var fs = actor.getFriends(bm) || [], best = null, br = 2;
    for (var i = 0; i < fs.length; i++) {
        var u = fs[i];
        if (!u || u === actor || u.id == -1 || u.getHp() <= 0) continue;
        var r = u.getHp() / u.getMaxHp();
        if (r < br) { br = r; best = u; }
    }
    return best || actor;
}
// [Ninja Rebirth] Neji 4+ Byakugan+ (2026-11-15): đánh thường (chiêu id < 20000) kèm sát thương = tỷ lệ × máu HIỆN TẠI mục tiêu (A1 2026-11-17; trước: máu tối đa)
var NR_NORMAL_HPPCT = { 30224: 0.05 };
function NR_normalHp(actor, target, cfg) {
    if (!actor || !target || target.id == -1 || cfg.id >= 20000 || !actor.findSkillByConfigId) return 0;
    if (actor._nrNormHp === undefined) {
        actor._nrNormHp = 0;
        for (var k in NR_NORMAL_HPPCT) if (actor.findSkillByConfigId(Number(k))) actor._nrNormHp += NR_NORMAL_HPPCT[k];
    }
    return actor._nrNormHp ? actor._nrNormHp * Math.max(0, target.getHp()) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")) : 0;
}
// [Ninja Rebirth] Neji vượt qua +2 (C1 H1 R1 2026-11-15): đánh thường kèm sát thương riêng = % máu hiện tại mục tiêu (A1 2026-11-17), trừ thẳng qua willKillHp
// (như sát thương kèm thêm — không bị thủ / khắc hệ / Duyên đổi, hiện số riêng); cộng dồn nếu mục tiêu đang chờ một lượng willKillHp khác.
function NR_normalHpHit(actor, target, cfg, timepoint, notImmune) {
    var v = notImmune ? NR_normalHp(actor, target, cfg) : 0;
    if (!(v > 0)) return;
    v = Math.floor(NR_pctHpDmg(actor, target, v));
    target.willKillHp = (target.willKillHpPoint > 0 ? target.willKillHp || 0 : 0) + v;
    target.willKillHpPoint = timepoint + _battle_runningout_split * 20;
    actor.dmgTotal += v;
}
// [Ninja Rebirth] POWERKILL (giảm chakra khi công) của các passive này chỉ áp cho đánh thường (cfg.id < 20000) — Neji 30224 (C1 2026-11-15)
var NR_POWERKILL_NORMAL = { 30224: true };
// [Ninja Rebirth] hồi máu đúng effval (không cộng công chakra) — Chouji 2+ 30212 hồi đúng 15000
var NR_HEAL_FLAT = { 30212: true };
// [Ninja Rebirth] hệ số sát thương theo điều kiện (2026-11-15):
// Raikage IV 5+ 30445: mục tiêu trên 50% máu -> x1.75; Hokage II 4+ 30464 (bị động): sát thương lên ninja tộc Uchiha x1.2 (danh sách người dùng duyệt U1)
var NR_HP_ABOVE_AMP = { 30445: { hp: 0.5, amp: 0.75 } };
// Hokage II 4 20464: +10% (2026-11-28, ADR 0086); 4+ 30464: 20% -> 30% (giữ chênh, người dùng chọn). Có cả hai chiêu thì vòng lặp lấy khóa sau (30464).
var NR_CLAN_UCHIHA = [10030, 10120, 10160, 10370, 10570, 10610, 10700, 10780, 10830, 10860, 10920, 10940];
var NR_CLAN_AMP = { 20464: { pct: 0.1, ids: NR_CLAN_UCHIHA }, 30464: { pct: 0.3, ids: NR_CLAN_UCHIHA } };
function NR_condAmp(actor, target, cfg) {
    var f = 1, h = NR_HP_ABOVE_AMP[cfg.id];
    if (h && target && target.getMaxHp() > 0 && target.getHp() > target.getMaxHp() * h.hp) f *= 1 + h.amp;
    if (actor && actor.findSkillByConfigId && target && target.hero && target.hero.config) {
        if (actor._nrClan === undefined) {
            actor._nrClan = null;
            for (var k in NR_CLAN_AMP) if (actor.findSkillByConfigId(Number(k))) actor._nrClan = NR_CLAN_AMP[k];
        }
        if (actor._nrClan && actor._nrClan.ids.indexOf(Number(target.hero.config.id)) >= 0) f *= 1 + actor._nrClan.pct;
    }
    return f;
}
// [Ninja Rebirth] Hokage II 1+ Thuật Phi Lôi+ 30461: không bị ngắt chiêu (luôn luôn)
var NR_NOBREAK_ALWAYS = { 30461: true };
function NR_rndAlly(actor, bm) {
    var fs = actor.getFriends(bm) || [], c = [];
    for (var i = 0; i < fs.length; i++) if (fs[i] && fs[i] !== actor && fs[i].id != -1 && fs[i].getHp() > 0) c.push(fs[i]);
    return c.length ? c[actor.getRdn(c.length)] : actor;
}
// [Ninja Rebirth] Gai 4+ Chuyên gia Taijutsu+ (người dùng chọn L1 2026-11-15): công VL lúc tính sát thương vật lý += tỷ lệ × máu đã mất.
var NR_LOSTHP_ATK = { 30404: 0.01, 30075: 0.01 };   // + Rock Lee 5+ Lục Môn Toàn Khai+ (2026-11-15)
function NR_lostHpAtk(u) {
    if (!u || !u.findSkillByConfigId) return 0;
    if (u._nrLostAtk === undefined) {
        u._nrLostAtk = 0;
        for (var k in NR_LOSTHP_ATK) if (u.findSkillByConfigId(Number(k))) u._nrLostAtk = NR_LOSTHP_ATK[k];
    }
    return u._nrLostAtk ? Math.floor(u._nrLostAtk * Math.max(0, u.getMaxHp() - u.getHp())) : 0;
}
// [Ninja Rebirth] Karin 3+ Sương Thơm+ (6 đòn, người dùng chọn C2 2026-11-14): giảm 15 chakra một lần mỗi mục tiêu mỗi lần ra chiêu.
var NR_POWER_ONCE = { 30353: true };
// Mỗi đòn là một hành động riêng (clone không giữ trường riêng) -> nhớ trên mục tiêu: cùng người ra chiêu + cùng chiêu trong 2s = cùng lần ra chiêu
// (6 đòn của 30353 trong ~0.5s, hồi chiêu 5 lượt). timepoint tất định theo seed -> server / client / replay như nhau.
function NR_onceSkip(act, key, timepoint) {
    var t = act.target;
    if (!t) return false;
    t._nrPowOnce = t._nrPowOnce || {};
    var last = t._nrPowOnce[key];
    if (last && last.a === act.actor && timepoint - last.t < 2000) return true;
    t._nrPowOnce[key] = { a: act.actor, t: timepoint };
    return false;
}
function NR_powerOnceSkip(act, skillId, timepoint) { return NR_onceSkip(act, skillId, timepoint); }
// Mục tiêu đang có hiệu ứng còn hiệu lực của chiêu skillId (NR_LINK_SKILL once: không cộng thêm lớp)
function NR_hasActiveSkill(unit, skillId) {
    var acts = unit.actions || [];
    for (var i = 0; i < acts.length; i++) {
        var sk = acts[i].skill;
        if (!sk || !sk.config || sk.config.id != skillId) continue;
        for (var j = 0; j < sk.effects.length; j++) if (sk.effects[j].isactive) return true;
    }
    return false;
}
// [Ninja Rebirth] Jugo 3+ Jishin Yan+ (4 đòn ~1.5s, người dùng chọn J2 2026-11-14): chỉ đòn đầu mỗi mục tiêu gây choáng, các đòn sau không làm mới.
var NR_STUN_ONCE = { 30523: true };
function NR_killCritOf(unit) {
    var acts = unit.actions || [];
    for (var i = 0; i < acts.length; i++) {
        var sk = acts[i].skill, ix = sk && sk.config && NR_KILL_CRIT[sk.config.id];
        if (!ix) continue;
        for (var j = 0; j < sk.effects.length; j++) {
            if (sk.effects[j].isactive && sk.effects[j].buffStatus == SKILLEFFECT_DMGUPWHENKILL) return sk.config.getValByKey("var_" + ix + "_base");
        }
    }
    return 0;
}

// [Ninja Rebirth] tướng có chiêu giải ấn: 1 toàn đội, 2 đơn, 4 đơn mạnh (danh sách của HUN)
var NR_JIEYIN_HERO = { 10410: 1, 10570: 1, 10640: 1, 10790: 1, 10810: 1, 10820: 1, 10830: 2, 10840: 2, 10860: 2, 10880: 2, 10900: 2, 10930: 2, 10940: 2, 10960: 2, 10970: 2, 11000: 2, 11020: 2, 11040: 4, 11060: 6, 11080: 4, 17000: 1, 17001: 1 };

var BattleActionGenerater = cc.Class.extend({

    /**
     * 生成一个战斗动作
     * @param actor             施法者
     * @param idea              想法
     * @param attackGroup       进攻队伍
     * @param defenceGroup      防守队伍
     * @param timepoint         发生时间点
     * @returns {Array}
     */
    generate: function(actor, idea, attackGroup, defenceGroup, timepoint) {
        var rtn = [];

        if (idea.target != null)
        {
            var ba = this.generateLogic(actor, idea, idea.target, idea.appendTargets, timepoint, attackGroup, defenceGroup, 0, null);
            if (ba != null)
            {
                rtn.push(ba);
            }
        }


        //为额外的目标发配技能影响，此action不返回施法者动作记录
        if (idea.appendTargets && idea.appendTargets.length > 0 && idea.target.id != -1)
        {
            for (var i = 0; i < idea.appendTargets.length; i++)
            {
                this.generateLogic(actor, idea, idea.appendTargets[i], null, timepoint, attackGroup, defenceGroup, i + 1, ba.linkRdn);
            }
        }

        return rtn;
    },

    /**
     * 为施法者生成一个battleAction
     * @param actor
     * @param idea
     * @param target
     * @param appendTargets
     * @param timepoint
     * @param ag
     * @param dg
     * @param ind                        多目标技能发射延时（依次增加）
     * @param actRdn                        随机链接技能的随机值
     * @returns {BattleAction}
     */
    generateLogic: function(actor, idea, target, appendTargets, timepoint, ag, dg, ind, actRdn) {
        var sk = idea.skill;
        var cfg = sk.config;

        var ba = new BattleAction();
        ba.actor = actor;
        ba.target = target;
        ba.appendTargets = appendTargets;
        ba.skill = idea.skill;
        ba.casterAction = true;
        if (target.id == -1)
        {
            //地板技能
            ba.groundPos = target.getCurPosition();
            BattleManager.shared().groundGrounp.push(target);
        }

        //特殊处理：迪达拉自爆技能（当技能id为20311时，判断actor血量是否小于等于10%，是则提高50%的伤害(标志位)，并且在动作完成时杀死迪达拉）
        // [Ninja Rebirth] ADR 0048: ngưỡng 20% -> 30% máu (2026-11-14 người dùng: về lại 20% theo bảng chỉnh chiêu); Tự Nổ+ 30311 (thức tỉnh) -> Tự Nổ 2+ 30315 (bản gốc chỉ có 20311)
        if (sk.config.id == 20311 || (sk.config.id == 30311 && Config.skill[30315]))
        {
            var hpper = actor.getHp() / actor.getMaxHp();
            if (hpper < .2)
            {
                var clonesk = sk.clone();
                clonesk.config = Config.skill[sk.config.id == 30311 ? 30315 : 20315];
                ba.explodeMode = true;
                ba.skill = clonesk;
                sk = clonesk;
            }
        }

        //特殊处理：佩恩大招 20381（大招）的时候，随机改成20385或20386
        // [Ninja Rebirth] + Pain 1+ 30381 -> 30385 / 30386 (đợt 11 phần 2, 2026-11-15)
        var nrPain = sk.config.id == 30381 ? 10000 : 0;
        if (sk.config.id == 20381 || sk.config.id == 30381)
        {
            var clonesk = sk.clone();
            var rdn = actor.getRdn(100);
            if (actRdn != null)
            {
                rdn = actRdn;
            }
            if (rdn < 50)
            {
                clonesk.config = Config.skill[20385 + nrPain];
            } else
            {
                clonesk.config = Config.skill[20386 + nrPain];
            }
            ba.linkRdn = rdn;
            ba.skill = clonesk;
            sk = clonesk;
            cfg = sk.config;
        }


        //特殊处理：小南 20362（小招）的时候，随机改成20366或20367或20368
        //特殊处理：三代 20413（小招）的时候，随机换成20415，20416，20417中的一个
        //特殊处理：博人 11000（小招）的时候，随机改成21008，21009，21010
        //特殊处理：成年勘九郎 21015（小招）的时候，随机改成21016，21017，21018
        //特殊处理：大筒木羽衣 21027（小招）的时候，随机改成21028，21029
        if ((sk.config.id == 20362 || sk.config.id == 30362 || sk.config.id == 20413 || sk.config.id == 30413 || sk.config.id == 11000 || sk.config.id == 21015 || sk.config.id == 21027) && sk.clonesk)
        {
            var sourcesk = sk;
            var clonesk = sk.clonesk;
            ba.linkRdn = rdn;
            ba.skill = clonesk;
            sk.clonesk = null;
            sk = clonesk;
            sk.sourceskill = sourcesk;
            cfg = sk.config;
        }


        var o1 = this.isEffectEffcted(actor, cfg, sk, "1");
        var o2 = this.isEffectEffcted(actor, cfg, sk, "2");
        var o3 = this.isEffectEffcted(actor, cfg, sk, "3");


        if (o1 || o2 || o3)
        {
            //如果有效果触发,将技能复制并push至目标受攻击堆栈，返回施法BattleAction
            var effsk = ba.skill.clone();
            var efba = new BattleAction();

            //没有计算移除影响时间，在实际产生影响时计算（因为需要判断改效果的类型）
            var skdamdelay = this.getSkillDelayDamtime(actor, target, cfg);
            if (o1)
            {
                effsk.effects[0].isactive = true;
                //当前时间 + 技能本身效果产生延时 + 间隔产生时间 - 大招暂停时间
                //effsk.effects[0].startCountPoint = timepoint + skdamdelay + ind*cfg.getValByKey("mutidam_time") - sk.castpause;
                //现在大招不暂停战斗系统，因此不需要再减暂停时间
                effsk.effects[0].startCountPoint = timepoint + skdamdelay + ind * cfg.getValByKey("muti_target_time");

            }

            if (o2)
            {
                effsk.effects[1].isactive = true;
                //            effsk.effects[1].startCountPoint = timepoint + skdamdelay + ind*cfg.getValByKey("mutidam_time") - sk.castpause;
                //现在大招不暂停战斗系统，因此不需要再减暂停时间
                effsk.effects[1].startCountPoint = timepoint + skdamdelay + ind * cfg.getValByKey("muti_target_time");
            }

            if (o3)
            {
                effsk.effects[2].isactive = true;
                //            effsk.effects[2].startCountPoint = timepoint + skdamdelay + ind*cfg.getValByKey("mutidam_time") - sk.castpause;
                //现在大招不暂停战斗系统，因此不需要再减暂停时间
                effsk.effects[2].startCountPoint = timepoint + skdamdelay + ind * cfg.getValByKey("muti_target_time");
            }
            efba.actor = actor;
            efba.target = target;
            efba.skill = effsk;
            efba.casterAction = false;
            if (ba.explodeMode)
            {
                efba.explodeMode = true;
            }

            //如果是跳跃技能，则需要告知跳跃次数
            if (cfg.getValByKey("arng") == SKILLARNG_JUMP)
            {
                efba.jumpAction = cfg.getValByKey("lauch_num");
            }

            if (idea && idea.strongCharmForce)
            {
                efba.strongCharmCast = true;   // [Ninja Rebirth] nộ do cuồng loạn ép ra: vùng đánh tính theo phe mình
            }

            target.addBattleAction(efba);

            //施法增加能量(仅对第一目标使用时增加，附加目标计算时不增加能量）
            if ((cfg.getValByKey("type") == SKILLTYPE_RATE || cfg.getValByKey("type") == SKILLTYPE_COOLDOWN || cfg.getValByKey("type") == SKILLTYPE_ONSTART) && appendTargets != null)
            {
                //            actor.setPower(actor.getPower()+10);
                actor.setPower(actor.getPower() + 7);
            }


            //如果是共生则多复制一个到施法者身上（特殊处理）,并将目标的共生buff删除
            if ((cfg.getValByKey("var_1_effect") == SKILLEFFECT_DAMAGECOPY ||
                cfg.getValByKey("var_2_effect") == SKILLEFFECT_DAMAGECOPY ||
                cfg.getValByKey("var_3_effect") == SKILLEFFECT_DAMAGECOPY
            ) && appendTargets != null)
            {

                //如果目标有无敌或消失，则不起作用
                if (target.hasImmunity())
                {
                    for (var ii = 0; ii < target.actions.length; ii++)
                    {
                        if (target.actions[ii] == efba)
                        {
                            target.actions.splice(ii, 1);
                            break;
                        }
                    }
                } else
                {
                    var has = false;
                    var efbacp = efba.clone();
                    if (cfg.getValByKey("var_1_effect") != SKILLEFFECT_DAMAGECOPY)
                    {
                        efbacp.skill.effects[0] = BattleSkillEffect.newOneUnit();
                    } else
                    {
                        efbacp.skill.effects[0].feedbackTarget = target;
                        efba.skill.effects[0].buffStatus = 0;
                        has = true;
                    }
                    if (cfg.getValByKey("var_2_effect") != SKILLEFFECT_DAMAGECOPY)
                    {
                        efbacp.skill.effects[1] = BattleSkillEffect.newOneUnit();
                    } else
                    {
                        efbacp.skill.effects[1].feedbackTarget = target;
                        efba.skill.effects[1].buffStatus = 0;
                        has = true;
                    }
                    if (cfg.getValByKey("var_3_effect") != SKILLEFFECT_DAMAGECOPY)
                    {
                        efbacp.skill.effects[2] = BattleSkillEffect.newOneUnit();
                    } else
                    {
                        efbacp.skill.effects[2].feedbackTarget = target;
                        efba.skill.effects[2].buffStatus = 0;
                        has = true;
                    }
                    if (has)
                    {
                        efbacp.casterAction = false;
                        actor.addBattleAction(efbacp);
                    }
                }
            }

            //特殊处理：查克拉感知，如果是主动大招，则为所有的有感知buff单位加查克拉
            if ((sk.config.getValByKey("type") == SKILLTYPE_DRIVING) && appendTargets != null)
            {
                var allunit = ag.concat(dg);
                for (var i = 0; i < allunit.length; i++)
                {
                    var unit = allunit[i];
                    var mfske = unit.hasMagicFeel();
                    if (mfske != null)
                    {
                        var poweradd = 0;
                        if (mfske.buffEffVal2 == 0)
                        {
                            poweradd = mfske.buffEffVal;
                        } else
                        {
                            poweradd = unit.getMaxPower() * mfske.buffEffVal;
                        }
                        var realadd = unit.setPower(unit.getPower() + poweradd);

                        if (realadd > 0)
                        {
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onPowerUp, timepoint, unit, realadd);

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onPowerUp, [timepoint, unit, realadd]);
                            }

                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + unit.hero.config.name + "(id:" + unit.id + ",x:" + unit.getCurPosition().x + ",y:" + unit.getCurPosition().y + ")】获得了 " + poweradd + " 点能量");
                            }
                        }

                    }
                }
            }



            //将已使用的技能设置冷却
            if (appendTargets != null)
            {
                if (sk.sourceskill != null)
                {
                    sk.sourceskill.cooldown += sk.sourceskill.config.getValByKey("cd_rnd");
                } else
                {
                    sk.cooldown += sk.config.getValByKey("cd_rnd");
                    if (NR_RECAST[sk.config.id] && actor.getRdn(100) < NR_RECAST[sk.config.id]) sk.cooldown = 0;   // [Ninja Rebirth] NR_RECAST
                    if (NR_RECAST_IF[sk.config.id] && actor.findSkillByConfigId && actor.findSkillByConfigId(NR_RECAST_IF[sk.config.id].need)
                        && (!NR_RECAST_IF[sk.config.id].chance || actor.getRdn(100) < NR_RECAST_IF[sk.config.id].chance)) sk.cooldown = 0;   // [Ninja Rebirth] NR_RECAST_IF
                }
            }

            // 主动大招释放后消耗全部能量，防止无限连发大招
            if (sk.config.getValByKey("type") == SKILLTYPE_DRIVING)
            {
                actor.setPower(0);
            }


            //将其他技能的冷却轮减1
            if (appendTargets != null)
            {
                for (var i = 0; i < actor.hero.getSkills().length; i++)
                {
                    var ele = actor.hero.getSkills()[i];
                    if (ele == (sk.sourceskill == null ? sk : sk.sourceskill))
                    {
                        continue;
                    }

                    ele.cooldown--;
                    if (ele.cooldown < 0)
                    {
                        ele.cooldown = 0;
                    }
                }
            }

            return ba;
        }
        return null;
    },

    /**
     * 判断这个技能的效果是否会产生
     * @param actor
     * @param cfg
     * @param sk
     * @param effindex
     * @returns {boolean}
     */
    isEffectEffcted: function(actor, cfg, sk, effindex) {

        //特殊处理：卡卡西大招雷切（如果未达蓄力满值，则不触发第二个效果-眩晕）
        if (cfg.id == 20051 && !actor.skillcatagroyIsMaxCast && effindex == 2)
        {
            return false;
        }

        var rate = Math.floor((cfg.getValByKey("var_" + effindex + "_rat") +
            (sk.getLevel() - 1) * cfg.getValByKey("var_" + effindex + "_rat_inc")) * 100);
        var isEffected = false;
        if (rate >= 100)
        {
            return true;
        }
        if (rate == 0)
        {
            return false;
        }

        this.isInRate(actor, rate, 100);
        return isEffected;
    },

    /**
     * 判断一个随机数是否在指定范围内
     * @param actor
     * @param rate
     * @param toprate
     * @returns {boolean}
     */
    isInRate: function(actor, rate, toprate) {
        var rdn = actor.getRdn(toprate);
        return rdn <= rate;
    },

    /**
     * 计算技能对战斗单位本身造成的伤害 (如果是第一次计算，需计算技能的移除时间）
     * @param unit
     * @param timepoint
     * @param bm
     */
    countSkillEffect: function(unit, timepoint, bm) {
        var acts = unit.actions;
        var rtn = [];
        var ac;


        var nrT = null, nrJy = null;
        var len = acts.length;
        for (var i = 0; i < len; i++)
        {
            var isoneactive = false;

            // [Ninja Rebirth] phần lớn hành động chỉ nằm chờ: không có ô nào tới lúc bắt đầu, hết hạn hay xoá thì bỏ qua các bước đó
            var nrIdle = false;
            if (acts[i])
            {
                var nrE = acts[i].skill.effects, e0 = nrE[0], e1 = nrE[1], e2 = nrE[2];
                nrIdle = !(e0.doEffStarted ? e0.removePoint <= timepoint : (e0.isactive && e0.startCountPoint <= timepoint)) &&
                    !(e1.doEffStarted ? e1.removePoint <= timepoint : (e1.isactive && e1.startCountPoint <= timepoint)) &&
                    !(e2.doEffStarted ? e2.removePoint <= timepoint : (e2.isactive && e2.startCountPoint <= timepoint)) &&
                    (e0.isactive != false || e1.isactive != false || e2.isactive != false ||
                        !(e0.removePoint <= timepoint) || !(e1.removePoint <= timepoint) || !(e2.removePoint <= timepoint));
            }

            if (!nrIdle)
            {
            if (acts[i] && acts[i].skill.effects[0].startCountPoint <= timepoint && acts[i].skill.effects[0].isactive && !acts[i].skill.effects[0].doEffStarted)
            {
                ac = this.countSkillEffectByAction(acts[i], 1, bm, timepoint);
                isoneactive = true;
            }

            if (acts[i] && acts[i].target && acts[i].target.getHp() > 0)
            {
                if (acts[i] && acts[i].skill.effects[1].startCountPoint <= timepoint && acts[i].skill.effects[1].isactive && !acts[i].skill.effects[1].doEffStarted)
                {
                    ac = this.countSkillEffectByAction(acts[i], 2, bm, timepoint);
                    isoneactive = true;
                }
                if (acts[i] && acts[i].skill.effects[2].startCountPoint <= timepoint && acts[i].skill.effects[2].isactive && !acts[i].skill.effects[2].doEffStarted)
                {
                    ac = this.countSkillEffectByAction(acts[i], 3, bm, timepoint);
                    isoneactive = true;
                }
            }

            if (isoneactive)
            {
                if (ac != null && unit.id > 0)
                {
                    rtn.push(ac);
                }
            }


            }

            // [Ninja Rebirth] Giải ấn (toàn đội, đơn, đơn mạnh): thay 3 khối if quét lại mọi hiệu ứng ở từng hành động. Kết quả quét được nhớ
            // cho tới khi có gì thay đổi trong vòng lặp này (nrT = null), nên giống hệt bản gốc mà thời gian không tăng theo bình phương số hành động.
            if (isoneactive) nrT = null;
            var nrTar = acts[i] ? acts[i].target : null;
            var nrKind = nrTar ? NR_JIEYIN_HERO[nrTar.hero.config.id] : 0;
            if (nrKind)
            {
                if (nrT !== nrTar)
                {
                    nrT = nrTar;
                    nrJy = null;
                    var nrDeb = (nrKind & 3) ? nrTar.hasDebuff() : false;
                    if ((nrKind & 1) && nrDeb) nrJy = nrTar.hasJieYin() || nrJy;
                    if ((nrKind & 2) && nrDeb) nrJy = nrTar.hasJieYinDanTi() || nrJy;
                    if ((nrKind & 4) && nrTar.hasDebuffEx()) nrJy = nrTar.hasJieYinDanTiEx() || nrJy;
                }
                if (nrJy)
                {
                    nrTar.willJieYin = true;
                    nrTar.willJieYinSkillId = nrJy.id;
                }
            }


            if (nrIdle) continue;

            //清空已过时的技能影响。若3个效果已全部超时，则此action已完成使命，可以删除
            if (acts[i] && acts[i].skill.effects[0].doEffStarted && acts[i].skill.effects[0].removePoint <= timepoint)
            {
                acts[i].skill.effects[0].isactive = false;
                nrT = null;
                delete acts[i].skill.effects[0].limited;
                //如果是改变数值的buff，则需要相应恢复原数值
                this.resumeBuff(acts[i].target, acts[i].skill.effects[0], timepoint, acts[i].skill);
            }
            if (acts[i] && acts[i].skill.effects[1].doEffStarted && acts[i].skill.effects[1].removePoint <= timepoint)
            {
                acts[i].skill.effects[1].isactive = false;
                nrT = null;
                delete acts[i].skill.effects[1].limited;
                this.resumeBuff(acts[i].target, acts[i].skill.effects[1], timepoint, acts[i].skill);
            }
            if (acts[i] && acts[i].skill.effects[2].doEffStarted && acts[i].skill.effects[2].removePoint <= timepoint)
            {
                acts[i].skill.effects[2].isactive = false;
                nrT = null;
                delete acts[i].skill.effects[2].limited;
                this.resumeBuff(acts[i].target, acts[i].skill.effects[2], timepoint, acts[i].skill);
            }

            var delarr = null;
            if (acts[i] &&
                acts[i].skill.effects[0].isactive == false && acts[i].skill.effects[0].removePoint <= timepoint &&
                acts[i].skill.effects[1].isactive == false && acts[i].skill.effects[1].removePoint <= timepoint &&
                acts[i].skill.effects[2].isactive == false && acts[i].skill.effects[2].removePoint <= timepoint
            )
            {
                delarr = acts.splice(i, 1);
                nrT = null;
                i--;
            }

            if (delarr && delarr.length > 0)
            {
                var odelact = delarr[0];
                var thecfg = odelact.skill.config;

                //如果是跳跃技能，则重置并且跳至最近友方目标
                if (thecfg.getValByKey("arng") == SKILLARNG_JUMP)
                {

                    var delact = odelact.clone();

                    var delsk = delact.skill;
                    var delcfg = delsk.config;


                    var oldtar = delact.target;
                    if (delact.jumpAction > 0)
                    {
                        delact.jumpAction--;
                        for (var j = 0; j < delsk.effects.length; j++)
                        {
                            var eff = delsk.effects[j];
                            if (eff.startCountPoint > 0)
                            {
                                eff.isactive = true;
                                eff.doEffStarted = false;
                                eff.startCountPoint = timepoint + delcfg.getValByKey("muti_target_time");
                                eff.removePoint = 0;
                                eff.physicDmg = 0;
                                eff.magicDmg = 0;
                            }
                        }

                        var tar = delact.target;
                        var thedir = delact.jumpDirction;
                        if (thedir == 0)
                        {
                            var isagu = BattleAI.shared().isAgUnit(bm, tar);
                            thedir = isagu ? -1 : 1;
                            delact.jumpDirction = thedir;
                        }
                        var newtar = BattleAI.shared().findFriendByDirection(bm, tar, thedir);
                        if (newtar != null)
                        {
                            newtar.addBattleAction(delact);
                            delact.target = newtar;
                        } else
                        {
                            thedir = 0 - thedir;
                            delact.jumpDirction = thedir;
                            newtar = BattleAI.shared().findFriendByDirection(bm, tar, thedir);
                            if (newtar != null)
                            {
                                newtar.addBattleAction(delact);
                                delact.target = newtar;
                            }
                        }

                        EventDispatcher.shared().dispatchEvent(BattleEvent.onActionWillJump, timepoint, oldtar, delact, delcfg.getValByKey("muti_target_time"));

                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onActionWillJump, [timepoint, oldtar, delact, delcfg.getValByKey("muti_target_time")]);
                        }
                    }
                }
            }
        }

        return rtn;
    },


    /**
     * 计算action对战斗单位的影响
     * @param act
     * @param effindex
     * @param bm
     * @param timepoint
     */
    countSkillEffectByAction: function(act, effindex, bm, timepoint) {
        var actor = act.actor;
        var sk = act.skill;
        var cfg = sk.config;
        var target = act.target;
        var ske = sk.effects[effindex - 1];
        var dmgpersentup = 1;

        var vareffect = cfg.getValByKey("var_" + effindex + "_effect");

        // [Ninja Rebirth] NR_SRC_AMP: đánh dấu mục tiêu (ô hiệu ứng 1)
        if (effindex == 1 && NR_SRC_AMP[cfg.id] && target && target.id != -1)
            target._nrAmp = { a: actor, from: timepoint, until: timepoint + NR_SRC_AMP[cfg.id].dur, pct: NR_SRC_AMP[cfg.id].pct };
        // [Ninja Rebirth] ADR 0048: chiêu phụ (NR_LINK_SKILL) — một lần cho mỗi hành động của chiêu chính (ô hiệu ứng 1)
        if (effindex == 1 && !act.isCopyAction && !act.nrLinked && NR_LINK_SKILL[cfg.id] && Config.skill[NR_LINK_SKILL[cfg.id].id])
        {
            act.nrLinked = true;
            var nrl = NR_LINK_SKILL[cfg.id];
            if (!nrl.chance || actor.getRdn(100) < nrl.chance) {   // [Ninja Rebirth] chance: % kích chiêu phụ mỗi lần ra chiêu (quay 1 lần)
            var nrsk = new Skill(Config.skill[nrl.id]);
            nrsk.setLevel(sk.getLevel());
            var nra = new BattleAction();
            nra.casterAction = false;
            nra.actor = actor;
            nra.target = nrl.self ? actor : (nrl.rndAlly ? NR_rndAlly(actor, bm) : (nrl.lowAlly ? NR_lowAlly(actor, bm) : target));
            if (nrl.powerBelow && !(nra.target && nra.target.getPower() < nrl.powerBelow)) nra.target = null;   // [Ninja Rebirth] powerBelow: chỉ khi mục tiêu dưới X chakra
            nra.skill = nrsk;
            for (var nre = 0; nre < nrsk.effects.length; nre++)   // mọi ô có hiệu ứng (Hanzo 30487–30489 có 2 ô); ô trống giữ nguyên như cũ
            {
                if (nre > 0 && !Config.skill[nrl.id].getValByKey("var_" + (nre + 1) + "_effect")) continue;
                nrsk.effects[nre].startCountPoint = timepoint;
                nrsk.effects[nre].removePoint = 0;
                nrsk.effects[nre].isactive = true;
                nrsk.effects[nre].doEffStarted = false;
            }
            if (nra.target && nra.target.id != -1 && nra.target.getHp() > 0 && !(nrl.once && NR_hasActiveSkill(nra.target, nrl.id)))
                nra.target.addBattleAction(nra);
            }
        }


        //特殊处理：伤害收集者
        if (cfg.getValByKey("type") == 2 && actor.collectDmg > 0)
        {
            //如果该招是大招，则将收集伤害泄出
            if (target.id == -1)
            {
                //如果是木桩，则将伤害泄给木桩目标
                target.collectDmg = Math.floor(actor.collectDmg);
                target.collectDmgActor = actor;
            } else
            {
                if (target.hero.config.id == 16301)
                {
                    //三尾只受1点伤害
                    actor.collectDmg = 1;
                }

                target.willKillHp = target.hero.config.id == 16301 ? actor.collectDmg : Math.floor(actor.collectDmg * this.elementFactor(actor, target) * NRDuyen.dmgFactor(actor, target)); // [Ninja Rebirth] khắc hệ + Duyên ST/GST (ADR 0043)
                target.willKillHpPoint = timepoint + _battle_runningout_split * 20;
                //累计伤害
                actor.dmgTotal += actor.collectDmg;

                if (BattleManager.shared().openlog)
                {
                    cc.log("【" + target.hero.config.name + "】受到了收集伤害：" + actor.collectDmg);
                }
            }
            actor.collectDmg = 0;
        }

        /*
         * 地板单位，则复制动作给相应目标，并且从地板列表中删除，不再计算
         */
        if (target.id == -1 && !target.isActionsCopied)
        {
            if (target.followUnit != null)
            {
                target.setCurPosition(target.followUnit.getCurPosition());
                target.followUnit = null;
            }

            BattleManager.shared().removeGroundUnit(target);
            var eg = act.strongCharmCast ? actor.getAliveFriends(bm) : actor.getAliveEnemy(bm, false, false);
            if (eg.length > 0)
            {
                var arng = cfg.getValByKey("arng");


                var rangeeff = 0; //蓄力增加的影响范围
                //特殊技能对目标的处理
                if (actor.skillcatagroy > 0)
                {
                    switch (actor.skillcatagroypowertype)
                    {
                        //增加伤害
                        case SKILLEFFECTPOWDERTYPE_DMAGE:
                            if (vareffect == SKILLEFFECT_PHYSICDAMAGE)
                            {
                                stat_add(ske, "physicDmg", actor.skillcatagroyappendValue);
                            } else
                            {
                                stat_add(ske, "magicDmg", actor.skillcatagroyappendValue);
                            }
                            act.dmgUpvalue = actor.skillcatagroyappendValue;
                            break;
                        //增加目标数量
                        case SKILLEFFECTPOWDERTYPE_TARGETNUM:
                            break;
                        //增加影响范围
                        case SKILLEFFECTPOWDERTYPE_DISTANCE:
                            rangeeff = actor.skillcatagroyappendValue;
                            break;
                        case SKILLEFFECTPOWDERTYPE_DMAGETIME:
                            break;
                        case SKILLEFFECTPOWDERTYPE_DMAGEPERSENT:
                            //                        if(vareffect == SKILLEFFECT_PHYSICDAMAGE){
                            //                            ske.physicDmg *= (1.0+(actor.skillcatagroyappendValue/100));
                            //                        }else{
                            //                            ske.magicDmg *= (1.0+(actor.skillcatagroyappendValue/100));
                            //                        }
                            dmgpersentup = (1.0 + (actor.skillcatagroyappendValue / 100));
                            act.dmgUpPersent = dmgpersentup;
                            break;

                    }
                }
                switch (arng)
                {
                    case SKILLARNG_AREALOCK:
                    case SKILLARNG_AREAUNLOCK:
                    case SKILLARNG_GROUNDAREA:
                    case SKILLARNG_AREADISTANCE:
                        //如果是区域，则计算当前技能能够影响哪些目标
                        var dis = cfg.getValByKey("target_range") + rangeeff;
                        for (var i = 0; i < eg.length; i++)
                        {
                            var e = eg[i];
                            var rdis = Math.floor(Math.abs(e.getCurPosition().x - target.getCurPosition().x));
                            if (rdis <= dis)
                            {
                                var na = act.clone();
                                na.target = e;
                                e.addBattleAction(na);

                                if (target.collectDmg > 0)
                                {
                                    if (e.hero.config.id == 16301)
                                    {
                                        //三尾仅受1点伤害
                                        target.collectDmg = 1;
                                    }
                                    e.willKillHp = target.collectDmg;
                                    e.willKillHpPoint = timepoint + _battle_runningout_split * 20;

                                    if (target.collectDmgActor)
                                    {
                                        target.collectDmgActor.dmgTotal += target.collectDmg;
                                    }

                                    if (BattleManager.shared().openlog)
                                    {
                                        cc.log("【" + e.hero.config.name + "】受到了收集伤害：" + target.collectDmg);
                                    }
                                }
                            }
                        }
                        break;
                    case SKILLARNG_MUTIRANDOMLOCKRPEAT:
                        //随机可重复多目标
                        var targetsAppend = new Array();
                        targetsAppend = act.strongCharmCast ? BattleAI.shared().getRandomFriendRepeat(bm, actor, cfg.getValByKey("lauch_num")) :
                            BattleAI.shared().getRandomEnemyRepeat(bm, actor, cfg.getValByKey("lauch_num"), false, true);
                        for (var i = 0; i < targetsAppend.length; i++)
                        {
                            var na = act.clone();
                            na.skill.effects[effindex - 1].startCountPoint += (cfg.getValByKey("muti_target_time") * i + sk.castpause);
                            na.target = targetsAppend[i];
                            na.skill.effects[effindex - 1].isactive = true;
                            na.skill.effects[effindex - 1].doEffStarted = false;
                            targetsAppend[i].addBattleAction(na);

                            if (target.collectDmg > 0)
                            {
                                if (targetsAppend[i].hero.config.id == "16301")
                                {
                                    //三尾仅受1点伤害
                                    target.collectDmg = 1;
                                }

                                targetsAppend[i].willKillHp = target.collectDmg;
                                targetsAppend[i].willKillHpPoint = timepoint + _battle_runningout_split * 20;

                                if (target.collectDmgActor)
                                {
                                    target.collectDmgActor.dmgTotal += target.collectDmg;
                                }

                                if (BattleManager.shared().openlog)
                                {
                                    cc.log("【" + targetsAppend[i].hero.config.name + "】受到了收集伤害：" + target.collectDmg);
                                }
                            }
                        }
                        break;

                    case SKILLARNG_LINEAREA:
                        //移动地板单位
                        if (rangeeff > 0)
                        {
                            if (actor.getCurPosition().x < target.getCurPosition().x)
                            {
                                target.setCurPosition(cc.p(target.getCurPosition().x + rangeeff, target.getCurPosition().y));
                            } else
                            {
                                target.setCurPosition(cc.p(target.getCurPosition().x - rangeeff, target.getCurPosition().y));
                            }
                        }
                        //直线类型，目标和发起之间的目标全中
                        var dis = cfg.getValByKey("target_point") + rangeeff;
                        //移动木桩到正确的位置
                        if (target.getCurPosition().x > actor.getCurPosition().x)
                        {
                            target.getCurPosition().x = (actor.getCurPosition().x + dis);
                        } else if (target.getCurPosition().x < actor.getCurPosition().x)
                        {
                            target.getCurPosition().x = (actor.getCurPosition().x - dis);
                        } else
                        {

                        }
                        var ctarget = act.strongCharmCast ? actor.nearlyFriend(bm, false, true) : actor.nearlyEnemy(bm, false, true);
                        if (ctarget)
                        {
                            target.setCurPosition(ctarget.getCurPosition());
                        }
                        //发起者和木桩的方向 1 向右，-1向左
                        if (actor.getCurPosition().x < target.getCurPosition().x)
                        {
                            dir = 1;
                        } else
                        {
                            dir = -1;
                        }

                        for (var i = 0; i < eg.length; i++)
                        {
                            var e = eg[i];
                            var rdis = Math.floor(Math.abs(e.getCurPosition().x - actor.getCurPosition().x));
                            if (rdis <= dis && ((dir == 1 && e.getCurPosition().x > actor.getCurPosition().x)
                                || (dir == -1 && e.getCurPosition().x < actor.getCurPosition().x)
                            ))
                            {
                                var na = act.clone();
                                na.target = e;
                                na.skill.effects[effindex - 1].isactive = true;
                                na.skill.effects[effindex - 1].doEffStarted = false;
                                e.addBattleAction(na);


                                if (target.collectDmg > 0)
                                {
                                    if (e.hero.config.id == "16301")
                                    {
                                        //三尾仅受1点伤害
                                        target.collectDmg = 1;
                                    }
                                    e.willKillHp = target.collectDmg;
                                    e.willKillHpPoint = timepoint + _battle_runningout_split * 20;

                                    if (target.collectDmgActor)
                                    {
                                        target.collectDmgActor.dmgTotal += target.collectDmg;
                                    }

                                    if (BattleManager.shared().openlog)
                                    {
                                        cc.log("【" + e.hero.config.name + "】受到了收集伤害：" + target.collectDmg);
                                    }
                                }
                            }
                        }

                        break;
                    case SKILLARNG_ALLENEMY:
                        for (var i = 0; i < eg.length; i++)
                        {
                            var e = eg[i];
                            var na = act.clone();
                            na.target = e;
                            e.addBattleAction(na);

                            if (target.collectDmg > 0)
                            {
                                if (e.hero.config.id == "16301")
                                {
                                    //三尾仅受1点伤害
                                    target.collectDmg = 1;
                                }
                                e.willKillHp = target.collectDmg;
                                e.willKillHpPoint = timepoint + _battle_runningout_split * 20;

                                if (target.collectDmgActor)
                                {
                                    target.collectDmgActor.dmgTotal += target.collectDmg;
                                }

                                if (BattleManager.shared().openlog)
                                {
                                    cc.log("【" + e.hero.config.name + "】受到了收集伤害：" + target.collectDmg);
                                }
                            }
                        }
                        break;
                }
            }
            target.isActionsCopied = true;
            if (target.collectDmg > 0)
            {
                target.collectDmg = 0;
            }

            //计算完毕，如果是大招带来的地板目标，则清空大招数值
            if (actor.skillcatagroy > 0)
            {
                actor.resetSkillGrow();
            }
            return null;
        }


        var effval = 0;

        //技能效果值计算
        if (cfg.id < 50000 || cfg.id >= 60000)
        {
            //普通技能
            if (cfg.getValByKey("var_" + effindex + "_type") == 0)
            {
                effval = (cfg.getValByKey("var_" + effindex + "_base") + (sk.getLevel() - 1) * cfg.getValByKey("var_" + effindex + "_inc"));
            } else
            {
                effval = (cfg.getValByKey("var_" + effindex + "_base") + (sk.getLevel() - 1) * cfg.getValByKey("var_" + effindex + "_inc"));
            }
            if (effindex == 1 && NR_KILL_ULT.skills[cfg.id] && actor._nrUltBonus) effval += actor._nrUltBonus;   // [Ninja Rebirth] NR_KILL_ULT
        } else
        {
            //学院技能
            effval = (Math.pow(cfg.getValByKey("var_" + effindex + "_up"), (sk.getLevel() - 1)) - 1)
                / Math.log(cfg.getValByKey("var_" + effindex + "_up")) * cfg.getValByKey("var_" + effindex + "_inc")
                + cfg.getValByKey("var_" + effindex + "_base");
        }



        //========特殊技能成长处理============
        // [Ninja Rebirth] ADR 0044: Byakugou (20134) dùng công thức chuẩn base + inc × (cấp − 1) (10,04% + 0,64%/cấp) — bỏ tăng riêng
        if (false && cfg.id == 20134)
        {
            effval = 0;
            for (var i = 1; i <= sk.getLevel(); i++)
            {
                effval += 1 / (i + 120);
            }
            effval = Math.floor(effval * 1000) * 0.001;
            effval += cfg.getValByKey("var_" + effindex + "_base");
        }

        // [Ninja Rebirth] ADR 0046: Bình Tĩnh Suy Nghĩ (20202) dùng công thức chuẩn base + inc × (cấp − 1) (5,5 + 0,5/cấp) — bỏ tăng riêng
        if (false && cfg.id == 20202)
        {
            effval = 0;
            for (var i = 1; i <= sk.getLevel(); i++)
            {
                effval += 100 / (i + 100);
            }
            effval = Math.floor(effval * 1000) * 0.001;
            effval += cfg.getValByKey("var_" + effindex + "_base");
        }
        //===================================

        var efftime = 0;
        efftime = (cfg.getValByKey("time") +
            (sk.getLevel() - 1) * cfg.getValByKey("time_inc"));


        //免疫效果
        var imm = false;


        //========特殊技能成长处理(时间效果)============
        if (cfg.id == 20201 || cfg.id == 30201)   // [Ninja Rebirth] + Kagenui+ 30201 (F1 2026-11-16: trước đây bản thức tỉnh mất phần tăng thời gian theo cấp)
        {
            efftime = 0;
            for (var i = 1; i <= sk.getLevel(); i++)
            {
                efftime += 10000 / (i + 120);
            }

            efftime += cfg.getValByKey("time");

            efftime = Math.floor(efftime * 100) * 0.01;
        }
        //===================================


        //判断是否是多次伤害
        if (effindex == 1 && (
            vareffect != SKILLEFFECT_PHYSICDMGPERTIME &&
            vareffect != SKILLEFFECT_MAGICDMGPERTIME &&
            vareffect != SKILLEFFECT_POWERPERTIME
        ) &&
            !act.isCopyAction && cfg.getValByKey("dam_times") > 1)
        {
            var cptimes = cfg.getValByKey("dam_times") - 1;

            var timesplit = 0;
            var timeaddtion = 0;
            var tsarr = [];
            if (isNaN(cfg.getValByKey("mutidam_time")))
            {
                tsarr = cfg.getValByKey("mutidam_time").split("\/");
            } else
            {
                timesplit = cfg.getValByKey("mutidam_time");
            }

            for (var i = 0; i < cptimes; i++)
            {
                var cpa = act.clone();

                if (tsarr.length > 0)
                {
                    timeaddtion += parseInt(tsarr[i]);
                }
                //仅在计算第一个effect的时候复制，因此需要计算3个effect的时间
                cpa.skill.effects[0].startCountPoint = ske.startCountPoint +
                    (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));
                cpa.skill.effects[1].startCountPoint = ske.startCountPoint +
                    (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));
                cpa.skill.effects[2].startCountPoint = ske.startCountPoint +
                    (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));

                if (cpa.skill.effects[0].removePoint > 0)
                {
                    cpa.skill.effects[0].removePoint = ske.removePoint +
                        (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));
                }
                if (cpa.skill.effects[1].removePoint > 0)
                {
                    cpa.skill.effects[1].removePoint = ske.removePoint +
                        (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));
                }
                if (cpa.skill.effects[2].removePoint > 0)
                {
                    cpa.skill.effects[2].removePoint = ske.removePoint +
                        (tsarr.length > 0 ? (timeaddtion) : (timesplit * (i + 1)));
                }

                cpa.skill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                cpa.skill.effects[0].isactive = true;
                cpa.skill.effects[0].doEffStarted = false;
                cpa.skill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                cpa.skill.effects[1].isactive = true;
                cpa.skill.effects[1].doEffStarted = false;
                cpa.skill.effects[2].buffStatus = cfg.getValByKey("var_3_effect");
                cpa.skill.effects[2].isactive = true;
                cpa.skill.effects[2].doEffStarted = false;


                //特殊处理，如果是以下ID,仅在最后一个拷贝放置第三个SkillEffect
                if ((cfg.id == 20341 || cfg.id == 30341) && i < (cptimes - 1))   // [Ninja Rebirth] + Mizukishami+ 30341 (F1 2026-11-16): hất tung chỉ ở đòn cuối như bản thường
                {
                    act.skill.effects[2] = BattleSkillEffect.newOneUnit();
                    cpa.skill.effects[2] = BattleSkillEffect.newOneUnit();
                }

                cpa.isCopyAction = true;
                target.addBattleAction(cpa);
            }
        }


        //特殊处理（20421色诱术对女角色无效）— [Ninja Rebirth] cả bản "+" 30421 (Konohamaru 1+, người dùng chọn F1 2026-11-15)
        if (sk.config.id == 20421 || sk.config.id == 30421)
        {
            if (vareffect == SKILLEFFECT_CHARM && target.isFemale())
            {
                vareffect = SKILLEFFECT_PHYSICDAMAGE;
                efftime = 0;
            }
        }



        var vlske = actor.hasValueLimit();
        var acthasvl = null;
        // [Ninja Rebirth] bản gốc chỉ miễn 20453 Suijinheki; thêm bản thức tỉnh 30453 (Terumi Mei, người dùng chọn M1 2026-11-16):
        // không thì khiên miễn chakra 100% bị giảm hiệu quả kỹ năng hạ còn 40–55% -> đẩy lùi / sát thương chakra lọt qua
        if (vlske && vareffect != SKILLEFFECT_PHYSICDAMAGE && sk.config.id != 20453 && sk.config.id != 30453)
        {
            //当有数值抑制buff时，数字减少
            if (vlske.buffEffVal2 == 0)
            {
                effval += vlske.buffEffVal;
                acthasvl = { "t": 0, "v": vlske.buffEffVal };
            } else
            {
                effval = effval * (1 + vlske.buffEffVal);
                acthasvl = { "t": 1, "v": (1 + vlske.buffEffVal) };
            }
        }

        //无效效果
        if (vareffect == 0)
        {

        }
        //物伤
        else if (vareffect == SKILLEFFECT_PHYSICDAMAGE)
        {
            ske.buffStatus = SKILLEFFECT_PHYSICDAMAGE;

            var isshanbi = false;
            //检查目标是否闪避的buff，有则闪避
            var ske5 = target.hasShanbi();
            if (ske5 != null)
            {
                //有伤转回复
                var rdn = target.getRdn(100);
                if (rdn <= ske5.buffEffVal2)
                {
                    isshanbi = true;
                }
            }

            if (isshanbi)
            {
                ske.physicDmg = 0;
                ske.immunityType = 6;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 6);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 6]);
                }
            } else
            {

                var apd = actor.physicDmg + NR_lostHpAtk(actor);   // [Ninja Rebirth] NR_LOSTHP_ATK
                if (acthasvl)
                {
                    if (acthasvl.t == 0)
                    {
                        apd += acthasvl.v;
                    } else
                    {
                        apd *= acthasvl.v;
                    }
                }
                if (cfg.getValByKey("var_" + effindex + "_type") == 0)
                {
                    stat_add(ske, "physicDmg", (apd + actor.physicDmgAppendOnlyABattle + effval) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));
                } else if (cfg.getValByKey("var_" + effindex + "_type") == 1)
                {
                    stat_add(ske, "physicDmg", (apd * effval + actor.physicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));
                }

                stat_add(ske, "physicDmg", act.dmgUpvalue);
                stat_add(ske, "physicDmg", act.dmgUpPersent * ske.physicDmg - ske.physicDmg);

                ske.physicDmg -= Math.max(target.physicDef, 0) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                stat_add(ske, "physicDmg", ske.physicDmg * this.elementFactor(actor, target) * NRDuyen.dmgFactor(actor, target) * NR_srcAmp(actor, target, timepoint) * NR_condAmp(actor, target, cfg) - ske.physicDmg); // [Ninja Rebirth] khắc hệ + Duyên ST/GST (ADR 0043)
                if (ske.physicDmg <= 0)
                {
                    ske.physicDmg = 1;
                }
                //检查物免buff
                var pcObj = this.physicBuffCounter(actor, target, bm, timepoint, ske.physicDmg);
                var pc = pcObj.v;

                var cancrit = this.canCrit(actor, actor.physicCirt * 100, true);

                if (pc == -1)
                {
                    //物理免疫
                    ske.physicDmg = 0;
                    ske.immunityType = 1;
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 1);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 1]);
                    }
                } else if (pc == -2)
                {
                    //无敌
                    ske.physicDmg = 0;
                    ske.immunityType = 3;
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 3);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 3]);
                    }
                } else
                {

                    //计算最终伤害（物理伤害 - （ 物理防御 + 物理防御加成 + 物理免伤））
                    if (pcObj.n)
                    {
                        ske.physicDmg -= (pc) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                    } else
                    {
                        ske.physicDmg -= pc;
                    }

                    //如果物防大于伤害，则仅造成1点伤害
                    if (ske.physicDmg < 1 && !target.allxishou)
                    {
                        ske.physicDmg = 1;
                    }

                    if (target.allxishou == true)
                    {
                        ske.physicDmg = 0;
                        target.allxishou = false;
                    }

                    if (cancrit)
                    {
                        stat_add(ske, "physicDmg", 2 * ske.physicDmg - ske.physicDmg);
                        ske.isCritHit = true;
                    }
                }

                var dmgtoheal = false;
                //检查目标是否有伤转回复的buff，有则免伤且回复相应血量
                var ske4 = target.hasDmgToHeal();
                if (ske4 != null)
                {
                    //有伤转回复
                    var rdn = target.getRdn(100);
                    if (rdn <= ske4.buffEffVal2)
                    {
                        dmgtoheal = true;
                    }
                }


                //检查血伤是否超过10%，是则打断该角色正在施法的技能,并使角色进入受创硬直 (蓄力状态不受打断）
                if (ske.physicDmg > target.getMaxHp() / 15 && !dmgtoheal)
                {
                    //伤害不再打断技能
                    //            this.breakCast(bm,target,timepoint,act);
                    target.stiffpoint = timepoint + STIFFTIME;
                }



                //检查目标是否有反伤buff，有则需要给施法者也造成伤害
                var ske2 = target.hasFeedBack();
                if (ske2 != null)
                {
                    //有反伤，给施法者反弹
                    var dmg = 0;
                    if (ske2.buffEffVal2 == 0)
                    {
                        dmg = ske2.buffEffVal;
                    } else
                    {
                        dmg = ske2.buffEffVal * ske.physicDmg;
                    }
                    dmg = Math.floor(dmg);
                    ske.feedbackDmg = dmg;
                    ske.feedbackTarget = actor;
                    //特殊：猴子和三尾只被反弹1点伤害
                    if (actor.hero.config.id == 15281 || actor.hero.config.id == 16301)
                    {
                        dmg = 1;
                    }
                    if (dmg > 0)
                    {
                        //检查被反者是否有伤转回buff
                        var isadth = false;
                        var fsske = actor.hasDmgToHeal();
                        if (fsske != null)
                        {
                            var ardn = actor.getRdn(100);
                            if (ardn <= fsske.buffEffVal2)
                            {
                                isadth = true;
                            }
                        }
                        if (isadth)
                        {
                            var realheal = actor.healHp(dmg * fsske.buffEffVal);
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, actor, -Math.floor(realheal));

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, actor, -Math.floor(realheal)]);
                            }

                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" + actor.getCurPosition().x + ",y:" + actor.getCurPosition().y + ")】受到了 ==" + realheal + "== 点治疗");
                            }
                        } else
                        {

                            actor.killHp(dmg);

                            //检查目标是否有不死
                            if (actor.getHp() <= 0)
                            {
                                this.undeadActive(actor, timepoint);
                            }

                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, actor, Math.floor(dmg));

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, actor, Math.floor(dmg)]);
                            }


                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" + actor.getCurPosition().x + ",y:" + actor.getCurPosition().y + ")】受到了 ==" + Math.abs(dmg) + "== 点伤害");
                            }


                        }

                    }
                }

                //检查目标是否有共生buff，有则需要共生目标也造成伤害
                var ske3 = target.hasDmgCopy();
                if (ske3 != null)
                {
                    //有共生，复制伤害给目标
                    var dmg = 0;
                    if (ske3.buffEffVal2 == 0)
                    {
                        dmg = ske3.buffEffVal;
                    } else
                    {
                        dmg = ske3.buffEffVal * ske.physicDmg;
                    }
                    dmg = Math.floor(dmg);
                    ske.feedbackDmg = dmg;
                    ske.feedbackTarget = ske3.feedbackTarget;
                    if (dmg > 0 && ske.feedbackTarget)
                    {
                        //特殊：三尾仅受1点共生伤害
                        if (ske.feedbackTarget.hero.config.id == 16301)
                        {
                            dmg = 1;
                        }

                        //检查被反者是否有伤转回buff
                        var isadth = false;
                        var gschkske = ske.feedbackTarget.hasDmgToHeal();
                        if (gschkske != null)
                        {
                            var ardn = ske.feedbackTarget.getRdn(100);
                            if (ardn <= gschkske.buffEffVal2)
                            {
                                isadth = true;
                            }
                        }
                        if (isadth)
                        {
                            var realheal = ske.feedbackTarget.healHp(dmg * gschkske.buffEffVal);
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, ske.feedbackTarget, -Math.floor(realheal));

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, ske.feedbackTarget, -Math.floor(realheal)]);
                            }
                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + ske.feedbackTarget.hero.config.name + "(id:" + ske.feedbackTarget.id + ",x:" +
                                    ske.feedbackTarget.getCurPosition().x + ",y:" + ske.feedbackTarget.getCurPosition().y + ")】受到了 ==" + (realheal) + "== 点治疗");
                            }
                        } else
                        {
                            if (ske.feedbackTarget.getHp() > 0)
                            {
                                ske.feedbackTarget.killHp(dmg);
                                if (ske.feedbackTarget.getHp() <= 0)
                                {
                                    this.undeadActive(ske.feedbackTarget, timepoint);
                                }

                                EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, ske.feedbackTarget, Math.floor(dmg));

                                var bmg = BattleManager.shared();
                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, ske.feedbackTarget, Math.floor(dmg)]);
                                }
                                if (bmg && bmg.openlog)
                                {
                                    cc.log("[" + timepoint + "] >>【" + ske.feedbackTarget.hero.config.name + "(id:" + ske.feedbackTarget.id + ",x:" +
                                        ske.feedbackTarget.getCurPosition().x + ",y:" + ske.feedbackTarget.getCurPosition().y + ")】受到了 ==" + (dmg) + "== 点共生伤害");
                                }
                            }
                        }

                    }
                }

                //检查施法者是否有伤害加成
                var appenddmg = actor.hasDamageAppend();
                if (appenddmg && pc != -2)
                {
                    if (target.hero.config.id == "16301")
                    {
                        //三尾仅受1点伤害
                        appenddmg.buffEffVal = 1;
                    }
                    target.willKillHp = appenddmg.buffEffVal;
                    target.willKillHpPoint = timepoint + _battle_runningout_split * 20;

                    actor.dmgTotal += appenddmg.buffEffVal;
                }

                NR_normalHpHit(actor, target, cfg, timepoint, pc != -2);   // [Ninja Rebirth] NR_NORMAL_HPPCT: sát thương riêng (R1 2026-11-15)
                var appendPowerdmg = actor.hasPowerAppend(cfg.id);   // [Ninja Rebirth] cfg.id: NR_POWERKILL_NORMAL chỉ đánh thường
                if (appendPowerdmg && pc != -2)
                {
                    target.willAddPower = appendPowerdmg.buffEffVal;
                    target.willAddPowerPoint = timepoint + _battle_runningout_split * 20;

                    //特殊：宁次八卦六十四掌打蓝效果需要0.4系数 — [Ninja Rebirth] + Neji 1+ 30221 (F1 2026-11-15)
                    if (cfg.id == 20221 || cfg.id == 30221)
                    {
                        target.willAddPower *= 0.4;
                    }
                }


                //ske.physicDmg += appenddmg;

                //计算被影响后血量,如果有伤转回复则回复
                if (dmgtoheal)
                {
                    var realheal = target.healHp(ske.physicDmg * ske4.buffEffVal);
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, target, -Math.floor(realheal));


                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, target, -Math.floor(realheal)]);
                    }
                    if (bmg && bmg.openlog)
                    {
                        cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "(id:" + target.id + ",x:" +
                            target.getCurPosition().x + ",y:" + target.getCurPosition().y + ")】将 ==" + (realheal) + "== 伤害转化为治疗");
                    }

                    ske.physicDmg = 0;
                } else
                {
                    target.killHp(ske.physicDmg);

                    //检查目标是否有伤害收集，有则收集之
                    var dc = target.hasDmgCollecter();
                    if (dc)
                    {
                        var fval = 0;
                        if (dc.buffEffVal2 == 0)
                        {
                            fval = dc.buffEffVal;
                        } else
                        {
                            fval = ske.physicDmg * dc.buffEffVal;
                        }
                        fval = Math.floor(Math.abs(fval));
                        target.collectDmg += fval;

                        EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 4);
                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 4]);
                        }
                    }

                    //检查目标是否有不死
                    if (target.getHp() <= 0)
                    {
                        this.undeadActive(target, timepoint);
                    }

                    //检查施法者是否有吸血buff
                    var vske = actor.hasVampire();
                    if (vske != null)
                    {
                        var vheal = ske.physicDmg * (vske.buffEffVal);
                        var realheal = actor.healHp(vheal);
                        EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, actor, -Math.floor(realheal));

                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, actor, -Math.floor(realheal)]);
                        }

                        if (bmg && bmg.openlog)
                        {
                            cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" +
                                actor.getCurPosition().x + ",y:" + actor.getCurPosition().y + ")】受到了 ==" + (realheal) + "== 点治疗");
                        }
                    }


                    //检查目标是否有医疗查克拉，有则将伤害转治疗平均分给队友
                    var mhske = target.hasMagicHeal();
                    if (mhske != null)
                    {
                        var alldmg = ske.physicDmg * mhske.buffEffVal;
                        var friends = target.getAliveFriends(bm);
                        BattleAI.shared().removeUnit(friends, target);

                        if (friends.length > 0)
                        {
                            //特殊处理：香磷的技能，当此效果触发时，发动技能20355
                            var linkaction = new BattleAction();
                            linkaction.casterAction = true;
                            linkaction.actor = target;
                            var tgr = friends.slice(0);
                            linkaction.target = tgr[0];
                            tgr.splice(0, 1);
                            if (tgr.length > 0)
                            {
                                linkaction.appendTargets = tgr;
                            }
                            linkaction.skill = target.findSkillByConfigId(20355);
                            linkaction.skill.effects[0].buffStatus = SKILLEFFECT_HEAL;
                            linkaction.skill.effects[0].isactive = true;
                            linkaction.skill.effects[0].startCountPoint = timepoint;
                            linkaction.skill.effects[0].removePoint = 0;
                            linkaction.skill.effects[0].doEffStarted = false;
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onCast, timepoint, target, linkaction);
                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onCast, [timepoint, target, linkaction]);
                            }

                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >> 【" + target.hero.config.name + "(id:" + target.id + ",x:" + target.getCurPosition().x + ",y:" +
                                    target.getCurPosition().y + ")】施放了链接法术 - " + linkaction.skill.config.name);
                            }


                            if (friends.length > 0)
                            {
                                var healnum = Math.floor(alldmg / friends.length);
                                for (var i = 0; i < friends.length; i++)
                                {
                                    if (friends[i] == target)
                                    {
                                        continue;
                                    }
                                    var lacti = linkaction.clone();
                                    lacti.casterAction = false;
                                    lacti.target = friends[i];
                                    lacti.skill.effects[0].heal = healnum;
                                    linkaction.skill.effects[0].startCountPoint = timepoint
                                        + this.getSkillDelayDamtime(target, friends[i], lacti.skill.config);
                                    friends[i].addBattleAction(lacti);
                                }
                            }
                        }

                    }


                    //检查是否有死亡加攻buff
                    if (target.getHp() <= 0)
                    {
                        NR_onKill(actor, target);   // [Ninja Rebirth] NR_KILL_ULT
                        var agroup = actor.getAliveFriends(bm);
                        for (var i = 0; i < agroup.length; i++)
                        {
                            var ele = agroup[i];
                            if (ele.getHp() <= 0)
                            {
                                continue;
                            }
                            var dmk = ele.hasDMGupWhenKill();
                            if (dmk != null)
                            {
                                ele.physicDmgAppendOnlyABattle += dmk.buffEffVal;
                                ele.nrKillCrit = (ele.nrKillCrit || 0) + NR_killCritOf(ele);   // [Ninja Rebirth] Suigetsu 4+
                            }
                        }
                    }
                }
            }
        }

        //法伤 或 火伤 或 双狮拳（将查克拉作为附加伤害的技能）
        else if (vareffect == SKILLEFFECT_MAGICDAMAGE ||
            vareffect == SKILLEFFECT_FIREDAMAGE ||
            vareffect == SKILLEFFECT_SHUANGSHIQUAN
        )
        {
            ske.buffStatus = vareffect;


            var isshanbi = false;
            //检查目标是否闪避的buff，有则闪避
            var skeshanbi = target.hasShanbi();
            if (skeshanbi != null)
            {
                //有伤转回复
                var rdn = target.getRdn(100);
                if (rdn <= skeshanbi.buffEffVal2)
                {
                    isshanbi = true;
                }
            }

            if (isshanbi)
            {
                ske.magicDmg = 0;
                ske.immunityType = 6;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 6);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 6]);
                }
            } else
            {

                var amd = actor.magicDmg;
                // if (acthasvl)
                // {
                //     if (acthasvl.t == 0)
                //     {
                //         amd += acthasvl.v;
                //     } else
                //     {
                //         amd *= acthasvl.v;
                //     }
                // }
                //特殊处理：双狮拳
                if (ske.buffStatus == SKILLEFFECT_SHUANGSHIQUAN && NR_43_TGTMAXHP[cfg.id])
                {
                    stat_add(ske, "magicDmg", NR_pctHpDmg(actor, target, target.getMaxHp() * NR_43_TGTMAXHP[cfg.id]) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));   // [Ninja Rebirth] NR_43_TGTMAXHP
                    ske.buffEffVal = effval;
                } else if (ske.buffStatus == SKILLEFFECT_SHUANGSHIQUAN)
                {
                    stat_add(ske, "magicDmg", (amd + actor.getPower() * (effval) + effval + actor.magicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));
                    ske.buffEffVal = effval;
                } else
                {
                    if (cfg.getValByKey("var_" + effindex + "_type") == 0)
                    {
                        stat_add(ske, "magicDmg", (amd + effval + actor.magicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));
                    } else if (cfg.getValByKey("var_" + effindex + "_type") == 1)
                    {
                        stat_add(ske, "magicDmg", (amd * effval + actor.magicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times")));
                    }
                }



                //特殊处理，三代的技能20417发动后，需要额外发一招 20418
                if ((cfg.id == 20417 || cfg.id == 30417) && effindex == 1)   // [Ninja Rebirth] + 30417 -> 30418
                {
                    var lskill = new Skill(Config.skill[cfg.id + 1]);
                    lskill.setLevel(sk.getLevel());
                    var linkaction = new BattleAction();
                    linkaction.casterAction = false;
                    linkaction.actor = actor;
                    var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                    if (tobj.t.id == -1)
                    {
                        linkaction.target = target;
                        target.addBattleAction(linkaction)
                    } else
                    {
                        linkaction.target = tobj.t;
                        tobj.t.addBattleAction(linkaction);
                    }
                    var leffv = 0;
                    if (lskill.config.getValByKey("var_1_type") == 0)
                    {
                        leffv = (lskill.config.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                    } else
                    {
                        leffv = (cfg.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                    }
                    var leffv2 = 0;
                    if (lskill.config.getValByKey("var_2_type") == 0)
                    {
                        leffv2 = (lskill.config.getValByKey("var_2_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                    } else
                    {
                        leffv2 = (cfg.getValByKey("var_2_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"))
                    }
                    lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                    lskill.effects[0].startCountPoint = timepoint;
                    lskill.effects[0].removePoint = 0;
                    lskill.effects[0].isactive = true;
                    lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                    lskill.effects[0].buffEffVal = leffv;
                    lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                    lskill.effects[1].startCountPoint = timepoint;
                    lskill.effects[1].removePoint = 0;
                    lskill.effects[1].isactive = true;
                    lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                    lskill.effects[1].buffEffVal = leffv2;

                    linkaction.skill = lskill;
                }


                //特殊处理：木叶丸技能20423触发的时候，额外触发20425 — [Ninja Rebirth] 30423 (3+) kèm 30425 (người dùng chọn B1 2026-11-15)
                if ((cfg.id == 20423 || cfg.id == 30423) && effindex == 1)
                {
                    var lskill = new Skill(Config.skill[cfg.id == 30423 ? 30425 : 20425]);
                    lskill.setLevel(sk.getLevel());
                    var linkaction = new BattleAction();
                    linkaction.casterAction = false;
                    linkaction.actor = actor;
                    var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                    if (tobj.t.id == -1)
                    {
                        linkaction.target = target;
                        target.addBattleAction(linkaction)
                    } else
                    {
                        linkaction.target = tobj.t;
                        tobj.t.addBattleAction(linkaction);
                    }
                    var leffv = 0;
                    if (lskill.config.getValByKey("var_1_type") == 0)
                    {
                        leffv = (lskill.config.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                    } else
                    {
                        leffv = (cfg.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                    }
                    var leffv2 = 0;
                    if (lskill.config.getValByKey("var_2_type") == 0)
                    {
                        leffv2 = (lskill.config.getValByKey("var_2_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                    } else
                    {
                        leffv2 = (cfg.getValByKey("var_2_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"))
                    }
                    lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                    lskill.effects[0].startCountPoint = timepoint;
                    lskill.effects[0].removePoint = 0;
                    lskill.effects[0].isactive = true;
                    lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                    lskill.effects[0].buffEffVal = leffv;
                    lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                    lskill.effects[1].startCountPoint = timepoint;
                    lskill.effects[1].removePoint = 0;
                    lskill.effects[1].isactive = true;
                    lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                    lskill.effects[1].buffEffVal = leffv2;

                    linkaction.skill = lskill;
                }


                //特殊处理：佐助技能20031触发的时候，额外触发20035
                // [Ninja Rebirth] ADR 0047 (4A): Chidori+ 30031 (thức tỉnh) cũng kích Chidori 2+ 30035 — bản gốc chỉ có 20031
                var chidori2 = cfg.id == 20031 ? 20035 : (cfg.id == 30031 ? (Config.skill[30035] ? 30035 : 20035) : 0);
                if (chidori2 && effindex == 1 && Config.skill[chidori2])
                {
                    var lskill = new Skill(Config.skill[chidori2]);
                    lskill.setLevel(sk.getLevel());
                    var linkaction = new BattleAction();
                    linkaction.casterAction = false;
                    linkaction.actor = actor;
                    var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                    if (tobj.t.id == -1)
                    {
                        linkaction.target = tobj.t;
                        tobj.t.addBattleAction(linkaction);
                        var bmg = BattleManager.shared();
                        if (bmg)
                        {
                            bmg.groundGrounp.push(tobj.t);
                        }
                    } else
                    {
                        linkaction.target = tobj.t;
                        tobj.t.addBattleAction(linkaction);
                    }
                    var leffv = 0;
                    if (lskill.config.getValByKey("var_1_type") == 0)
                    {
                        leffv = (lskill.config.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                    } else
                    {
                        leffv = (cfg.getValByKey("var_1_base") +
                            (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                    }
                    lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                    lskill.effects[0].startCountPoint = timepoint;
                    lskill.effects[0].removePoint = 0;
                    lskill.effects[0].isactive = true;
                    lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                    lskill.effects[0].buffEffVal = leffv;

                    linkaction.skill = lskill;
                }


                //特殊处理：山椒鱼半藏20481触发时，将计算debuff累加伤害
                if (cfg.id == 20481 && effindex == 1)
                {
                    var lethallv = target.hasLethal(SKILLEFFECT_LETHAL);
                    if (lethallv > 0)
                    {
                        ske.magicDmg = ske.magicDmg * (lethallv / 2 + 1);
                        //移除目标的debuff
                        target.removeLethalBuff();
                    }
                }

                stat_add(ske, "magicDmg", act.dmgUpvalue);
                stat_add(ske, "magicDmg", act.dmgUpPersent * ske.magicDmg - ske.magicDmg);


                ske.magicDmg -= Math.max(target.magicDef, 0) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));

                if(acthasvl)
                {
                    if (acthasvl.t == 0)
                    {
                        ske.magicDmg += acthasvl.v;
                    } else
                    {
                        ske.magicDmg *= acthasvl.v;
                    }
                }

                stat_add(ske, "magicDmg", ske.magicDmg * this.elementFactor(actor, target) * NRDuyen.dmgFactor(actor, target) * NR_srcAmp(actor, target, timepoint) * NR_condAmp(actor, target, cfg) - ske.magicDmg); // [Ninja Rebirth] khắc hệ + Duyên ST/GST (ADR 0043)
                if (ske.magicDmg <= 0)
                {
                    ske.magicDmg = 1;
                }
                //检查魔免buff
                var mcObj = this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg);
                var mc = mcObj.v;
                var cancrit = this.canCrit(actor, actor.magicCirt * 100, false);

                if (mc == -1)
                {
                    ske.magicDmg = 0;
                    ske.immunityType = 2;
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                    }

                } else if (mc == -2)
                {
                    ske.magicDmg = 0;
                    ske.immunityType = 3;
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 3);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 3]);
                    }
                } else
                {
                    //计算最终伤害（魔法伤害-魔法防御）
                    if (mcObj.n)
                    {
                        ske.magicDmg -= (mc) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                    } else
                    {
                        ske.magicDmg -= mc;
                    }
                    if (vareffect == SKILLEFFECT_FIREDAMAGE)
                    {
                        //如果有点燃buff，则伤害加倍
                        if (target.hasFiredBuff())
                        {
                            stat_add(ske, "magicDmg", 2 * ske.magicDmg - ske.magicDmg);
                        }
                    }
                    //如果魔防大于伤害，则仅造成1点伤害
                    if (ske.magicDmg < 1 && !target.allxishou)
                    {
                        ske.magicDmg = 1;
                    }

                    if (target.allxishou)
                    {
                        ske.magicDmg = 0;
                        target.allxishou = false;
                    }

                    if (cancrit)
                    {
                        stat_add(ske, "magicDmg", 2 * ske.magicDmg - ske.magicDmg);
                        ske.isCritHit = true;
                    }
                }

                var dmgtoheal = false;
                //检查目标是否有伤转回复的buff，有则免伤且回复相应血量
                var ske4 = target.hasDmgToHeal();
                if (ske4 != null)
                {
                    //有伤转回复
                    var rdn = target.getRdn(100);
                    if (rdn <= ske4.buffEffVal2)
                    {
                        dmgtoheal = true;
                    }
                }



                //检查血伤是否超过10%，是则打断该角色正在施法的技能，并使角色进入硬直状态
                if (ske.magicDmg > target.getMaxHp() / 15 && !dmgtoheal)
                {
                    //伤害不再打断技能
                    //            this.breakCast(bm,target,timepoint,act);
                    target.stiffpoint = timepoint + STIFFTIME;
                }

                //检查目标是否有反伤buff，有则需要给施法者也造成伤害
                var ske2 = target.hasFeedBack();
                if (ske2 != null)
                {
                    //有反伤，给施法者反弹
                    var dmg = 0;
                    if (ske2.buffEffVal2 == 0)
                    {
                        dmg = ske2.buffEffVal;
                    } else
                    {
                        dmg = ske2.buffEffVal * ske.magicDmg;
                    }
                    dmg = Math.floor(dmg);
                    ske.feedbackDmg = dmg;
                    ske.feedbackTarget = actor;
                    //特殊：猴子和三尾只被反弹1点伤害
                    if (actor.hero.config.id == 15281 || actor.hero.config.id == 16301)
                    {
                        dmg = 1;
                    }
                    if (dmg > 0)
                    {
                        //检查被反者是否有伤转回buff
                        var isadth = false;
                        var fsske = actor.hasDmgToHeal();
                        if (fsske != null)
                        {
                            var ardn = actor.getRdn(100);
                            if (ardn <= fsske.buffEffVal2)
                            {
                                isadth = true;
                            }
                        }
                        if (isadth)
                        {
                            var realheal = actor.healHp(dmg * fsske.buffEffVal);
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, actor, -Math.floor(realheal));


                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, actor, -Math.floor(realheal)]);
                            }
                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" +
                                    actor.getCurPosition().x + ",y:" + actor.getCurPosition().y + ")】受到了 ==" + (realheal) + "== 点治疗");
                            }
                        } else
                        {
                            actor.killHp(dmg);
                            if (actor.getHp() <= 0)
                            {
                                this.undeadActive(actor, timepoint);
                            }

                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, actor, Math.floor(dmg));

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, actor, Math.floor(dmg)]);
                            }

                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" +
                                    actor.getCurPosition().x + ",y:" + actor.getCurPosition().y + ")】受到了 ==" + (dmg) + "== 点伤害");
                            }

                        }

                    }
                }

                //检查目标是否有共生buff，有则需要共生目标也造成伤害
                var ske3 = target.hasDmgCopy();
                if (ske3 != null)
                {
                    //有共生，复制伤害给目标
                    var dmg = 0;
                    if (ske3.buffEffVal2 == 0)
                    {
                        dmg = ske3.buffEffVal;
                    } else
                    {
                        dmg = ske3.buffEffVal * ske.magicDmg;
                    }
                    dmg = Math.floor(dmg);
                    ske.feedbackDmg = dmg;
                    ske.feedbackTarget = ske3.feedbackTarget;
                    if (dmg > 0 && ske.feedbackTarget)
                    {
                        //特殊：三尾仅受1点共生伤害
                        if (ske.feedbackTarget.hero.config.id == 16301)
                        {
                            dmg = 1;
                        }

                        //检查被反者是否有伤转回buff
                        var isadth = false;
                        var gschkske = ske.feedbackTarget.hasDmgToHeal();
                        if (gschkske != null)
                        {
                            var ardn = ske.feedbackTarget.getRdn(100);
                            if (ardn <= gschkske.buffEffVal2)
                            {
                                isadth = true;
                            }
                        }
                        if (isadth)
                        {
                            var realheal = ske.feedbackTarget.healHp(dmg * gschkske.buffEffVal);
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, ske.feedbackTarget, -Math.floor(realheal));

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, ske.feedbackTarget, -Math.floor(realheal)]);
                            }
                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >>【" + ske.feedbackTarget.hero.config.name + "(id:" + ske.feedbackTarget.id + ",x:" +
                                    ske.feedbackTarget.getCurPosition().x + ",y:" + ske.feedbackTarget.getCurPosition().y + ")】受到了 ==" + (realheal) + "== 点治疗");
                            }
                        } else
                        {
                            if (ske.feedbackTarget.getHp() > 0)
                            {
                                ske.feedbackTarget.killHp(dmg);
                                //检查目标是否有不死
                                if (ske.feedbackTarget.getHp() <= 0)
                                {
                                    this.undeadActive(ske.feedbackTarget, timepoint);
                                }

                                EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, ske.feedbackTarget, Math.floor(dmg));

                                var bmg = BattleManager.shared();
                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, ske.feedbackTarget, Math.floor(dmg)]);
                                }
                                if (bmg && bmg.openlog)
                                {
                                    cc.log("[" + timepoint + "] >>【" + ske.feedbackTarget.hero.config.name + "(id:" + ske.feedbackTarget.id + ",x:" +
                                        ske.feedbackTarget.getCurPosition().x + ",y:" + ske.feedbackTarget.getCurPosition().y + ")】受到了 ==" + ((dmg)) + "== 点共生伤害");
                                }
                            }
                        }

                    }
                }


                //检查施法者是否有伤害加成
                var appenddmg = actor.hasDamageAppend();
                if (appenddmg && mc != -2)
                {
                    if (target.hero.config.id == "16301")
                    {
                        //三尾仅受1点伤害
                        appenddmg.buffEffVal = 1;
                    }
                    target.willKillHp = appenddmg.buffEffVal;
                    target.willKillHpPoint = timepoint + _battle_runningout_split * 20;

                    actor.dmgTotal += appenddmg.buffEffVal;
                }

                NR_normalHpHit(actor, target, cfg, timepoint, mc != -2 && mc != -1);   // [Ninja Rebirth] NR_NORMAL_HPPCT: sát thương riêng (R1 2026-11-15)
                var appendPowerdmg = actor.hasPowerAppend(cfg.id);   // [Ninja Rebirth] cfg.id: NR_POWERKILL_NORMAL chỉ đánh thường
                if (appendPowerdmg && mc != -2 && mc != -1)
                {
                    target.willAddPower = appendPowerdmg.buffEffVal;
                    target.willAddPowerPoint = timepoint + _battle_runningout_split * 20;

                    //特殊：宁次八卦六十四掌打蓝效果需要0.4系数 — [Ninja Rebirth] + Neji 1+ 30221 (F1 2026-11-15)
                    if (cfg.id == 20221 || cfg.id == 30221)
                    {
                        target.willAddPower *= 0.4;
                    }
                }


                //            ske.magicDmg += appenddmg;

                //计算血量
                if (dmgtoheal)
                {
                    var realheal = target.healHp(ske.magicDmg);
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, target, -Math.floor(realheal));

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, target, -Math.floor(realheal)]);
                    }
                    if (bmg && bmg.openlog)
                    {
                        cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "(id:" + target.id + ",x:" +
                            target.getCurPosition().x + ",y:" + target.getCurPosition().y + ")】将 ==" + (realheal) + "== 伤害转化为治疗");
                    }

                    ske.magicDmg = 0;
                } else
                {
                    //特殊处理：迪达拉自爆技能（当技能id为20311时，判断actor血量是否小于等于10%，是则提高50%的伤害(标志位)，并且在动作完成时杀死迪达拉）
                    if (sk.config.id == 20315 || sk.config.id == 30315)
                    {
                        if (act.explodeMode)
                        {
                            // [Ninja Rebirth] ADR 0048: +50% -> +100% sát thương khi tự nổ
                            stat_add(ske, "magicDmg", 2.0 * ske.magicDmg - ske.magicDmg);
                            if (actor.getHp() > 0)
                            {
                                actor.setHp(0);
                                EventDispatcher.shared().dispatchEvent(BattleEvent.killCalledUnit, actor);
                                var bmg = BattleManager.shared();
                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.killCalledUnit, [actor]);
                                }
                            }
                        }
                    }


                    target.killHp(ske.magicDmg);
                    //检查目标是否有不死
                    if (target.getHp() <= 0)
                    {
                        this.undeadActive(target, timepoint);
                    }

                    //检查施法者是否有吸血buff(不再起作用了)
                    //                var vske = actor.hasVampire();
                    //                if(vske!=null){
                    //                    var vheal = ske.magicDmg * (vske.buffEffVal);
                    //                    var realheal = actor.healHp(vheal);
                    //                    EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal,timepoint,actor,-Math.floor(realheal));
                    //
                    //                    var bmg = BattleManager.shared();
                    //                    if(bmg.replaydata){
                    //                        bmg.replaydata.pushAction(timepoint,BattleEvent.onHeal,[timepoint,actor,-Math.floor(realheal)]);
                    //                    }
                    //                    if(bmg && bmg.openlog){
                    //                        cc.log("["+timepoint+"] >>【" + actor.hero.config.name+ "(id:"+actor.id + ",x:"+
                    //                            actor.getCurPosition().x+",y:"+actor.getCurPosition().y+")】受到了 =="+(realheal)+"== 点治疗");
                    //                    }
                    //                }

                    //检查目标是否有鲛肌（将伤害的百分比转化成法伤）
                    var jjske = target.hasJiaoJi();
                    if (jjske != null)
                    {
                        var md = ske.magicDmg * (jjske.buffEffVal);
                        stat_add(target, "magicDmg", md);
                        EventDispatcher.shared().dispatchEvent(BattleEvent.onDamageUp, timepoint, target, md);


                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onDamageUp, [timepoint, target, md]);
                        }
                    }

                    //检查目标是否有医疗查克拉，有则将伤害转治疗平均分给队友
                    var mhske = target.hasMagicHeal();
                    if (mhske != null)
                    {
                        var alldmg = ske.magicDmg * mhske.buffEffVal;
                        var friends = target.getAliveFriends(bm);
                        BattleAI.shared().removeUnit(friends, target);

                        if (friends.length > 0)
                        {
                            //特殊处理：香磷的技能，当此效果触发时，发动技能20355
                            var linkaction = new BattleAction();
                            linkaction.casterAction = true;
                            linkaction.actor = target;
                            var tgr = friends.slice(0);
                            linkaction.target = tgr[0];
                            tgr.splice(0, 1);
                            if (tgr.length > 0)
                            {
                                linkaction.appendTargets = tgr;
                            }
                            linkaction.skill = target.findSkillByConfigId(20355);
                            linkaction.skill.effects[0].buffStatus = SKILLEFFECT_HEAL;
                            linkaction.skill.effects[0].isactive = true;
                            linkaction.skill.effects[0].startCountPoint = timepoint;
                            linkaction.skill.effects[0].removePoint = 0;
                            linkaction.skill.effects[0].doEffStarted = false;
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onCast, timepoint, target, linkaction);
                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onCast, [timepoint, target, linkaction]);
                            }

                            if (bmg && bmg.openlog)
                            {
                                cc.log("[" + timepoint + "] >> 【" + target.hero.config.name + "(id:" + target.id + ",x:" + target.getCurPosition().x + ",y:" +
                                    target.getCurPosition().y + ")】施放了链接法术 - " + linkaction.skill.config.name);
                            }


                            if (friends.length > 0)
                            {
                                var healnum = Math.floor(alldmg / friends.length);
                                for (var i = 0; i < friends.length; i++)
                                {
                                    if (friends[i] == target)
                                    {
                                        continue;
                                    }
                                    var lacti = linkaction.clone();
                                    lacti.casterAction = false;
                                    lacti.target = friends[i];
                                    lacti.skill.effects[0].heal = healnum;
                                    linkaction.skill.effects[0].startCountPoint = timepoint
                                        + this.getSkillDelayDamtime(target, friends[i], lacti.skill.config);
                                    friends[i].addBattleAction(lacti);
                                }
                            }
                        }

                    }


                    //检查是否有死亡加攻buff
                    if (target.getHp() <= 0)
                    {
                        NR_onKill(actor, target);   // [Ninja Rebirth] NR_KILL_ULT
                        var agroup = actor.getAliveFriends(bm);
                        for (var i = 0; i < agroup.length; i++)
                        {
                            var ele = agroup[i];
                            if (ele.getHp() <= 0)
                            {
                                continue;
                            }
                            var dmk = ele.hasDMGupWhenKill();
                            if (dmk != null)
                            {
                                ele.physicDmgAppendOnlyABattle += dmk.buffEffVal;
                                ele.nrKillCrit = (ele.nrKillCrit || 0) + NR_killCritOf(ele);   // [Ninja Rebirth] Suigetsu 4+
                            }
                        }
                    }
                }
            }
        }

        //血上限
        else if (vareffect == SKILLEFFECT_MAXHP || vareffect == SKILLEFFECT_MAXHP_EX)
        {
            ske.buffStatus = vareffect;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
            if (effval < 0 && NR_isPctBoss(target)) effval = ske.buffEffVal = 0;   // [Ninja Rebirth] boss Kaguya miễn giảm máu tối đa
            //如果尚未为buff增加效果则增加（猴子不受此buff影响）
            if (!ske.doEffStarted && target.hero.config.id != 15281)
            {
                if (ske.buffEffVal2 == 0)
                {
                    target.setMaxHp(target.getMaxHp() + effval);
                    target.setHp(target.getHp() + effval);
                } else
                {
                    target.setMaxHp(target.getMaxHp() * (1 + effval));
                    target.setHp(target.getHp() * (1 + effval));
                }
            }
        }

        //法攻
        else if (vareffect == SKILLEFFECT_MAGICDMGUP)
        {
            ske.buffStatus = SKILLEFFECT_MAGICDMGUP;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
            if (!ske.doEffStarted) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            //如果尚未为buff增加效果则增加
            if (!ske.doEffStarted)
            {
                if (ske.buffEffVal2 == 0)
                {
                    stat_add(target, "magicDmg", effval);
                } else
                {
                    stat_add(target, "magicDmg", (1 + effval) * target.magicDmg - target.magicDmg);
                }
            }


            //特殊处理，团臧的技能20471发动后，需要额外发一招 20476
            // [Ninja Rebirth] Danzo 1+ Izanagi+ 30471 kích 30476 như bản gốc (người dùng chọn Z1 2026-11-15)
            if ((cfg.id == 20471 || cfg.id == 30471) && effindex == 2)
            {
                var lskill = new Skill(Config.skill[cfg.id == 30471 ? 30476 : 20476]);
                lskill.setLevel(sk.getLevel());
                var linkaction = new BattleAction();
                linkaction.casterAction = false;
                linkaction.actor = actor;
                var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                tobj.t.addBattleAction(linkaction);
                linkaction.target = tobj.t;
                if (tobj.t.id == -1)
                {
                    BattleManager.shared().groundGrounp.push(tobj.t);
                }
                var leffv = 0;
                if (lskill.config.getValByKey("var_1_type") == 0)
                {
                    leffv = (lskill.config.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                } else
                {
                    leffv = (cfg.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                }
                var leffv2 = 0;
                if (lskill.config.getValByKey("var_2_type") == 0)
                {
                    leffv2 = (lskill.config.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                } else
                {
                    leffv2 = (cfg.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                }
                lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                lskill.effects[0].startCountPoint = timepoint;
                lskill.effects[0].removePoint = 0;
                lskill.effects[0].isactive = true;
                lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[0].buffEffVal = leffv;
                lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                lskill.effects[1].startCountPoint = timepoint;
                lskill.effects[1].removePoint = 0;
                lskill.effects[1].isactive = true;
                lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[1].buffEffVal = leffv2;

                linkaction.skill = lskill;
            }
        }

        //眩晕
        else if ((vareffect == SKILLEFFECT_STUN || vareffect == SKILLEFFECT_STUN_EXT) && NR_STUN_ONCE[cfg.id] && NR_onceSkip(act, "stun" + cfg.id, timepoint))
        {
            ske.buffStatus = 0;      // [Ninja Rebirth] NR_STUN_ONCE: đòn sau của cùng lần ra chiêu không choáng / làm mới choáng
            ske.isactive = false;
        }
        else if (vareffect == SKILLEFFECT_STUN || vareffect == SKILLEFFECT_STUN_EXT)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                // var rate = (cfg.getValByKey("var_" + effindex + "_base") + cfg.getValByKey("var_" + effindex + "_inc") * (sk.getLevel() - 1)) * 100;
                // var rdn = target.getRdn(100);
                // if (rdn <= rate)
                // {

                //     ske.buffStatus = SKILLEFFECT_STUN;
                //     ske.breakcast = true;
                //     //打断施法
                //     this.breakCast(bm, target, timepoint, null);
                // }
                // else{
                //     ske.buffStatus = 0;
                //     ske.isactive = false;
                // }


                ske.buffStatus = vareffect;
                ske.breakcast = true;
                //打断施法
                this.breakCast(bm, target, timepoint, null);
            }
        }
        // 免被击退和击飞
        else if(vareffect == SKILLEFFECT_PUSH_IMMUNE){
            ske.buffStatus = vareffect;
        }
        //击退或击飞
        else if (vareffect == SKILLEFFECT_PUSH || vareffect == SKILLEFFECT_KNOCFLY)
        {

            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;
            if (mc == -1 || mc == -2 || target.hasPushImmune()) //防击退
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = cfg.getValByKey("var_" + effindex + "_effect");
                ske.pushDistance += effval;
                var dir = (actor.getCurPosition().x > target.getCurPosition().x) ? -1 : 1;
                var topos = cc.p(target.getCurPosition().x + (dir * effval), target.getCurPosition().y);

                //判断是否会被边缘卡住
                var lside = ((battleMap.width - WINSIZE.width) / 2);
                var rside = (battleMap.width - lside);
                var inscreen = ((target.getCurPosition().x >= lside) && (target.getCurPosition().x <= rside));
                if (inscreen)
                {
                    var toposoutscr = ((topos.x < lside) || (topos.x > rside));
                    if (toposoutscr)
                    {
                        if (topos.x < lside)
                        {
                            topos.x = lside;
                        } else if (topos.x > rside)
                        {
                            topos.x = rside;
                        }
                    }
                }

                //先广播击退或击飞的事件，避免视图同步位置
                var evt = cfg.getValByKey("var_" + effindex + "_effect") == SKILLEFFECT_PUSH ? BattleEvent.onPush : BattleEvent.onPushFly;
                EventDispatcher.shared().dispatchEvent(evt, timepoint, target, topos);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, evt, [timepoint, target, topos]);
                }


                //设置击飞硬直
                target.pushstiffpoint = timepoint + PUSHSTIFFTIME;


                //设置位置
                target.setCurPosition(topos);

                //打断施法
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);


                //清空以此人为目标的单位想法（以防单位跟过去施法）
                if (target)
                    var allunit = bm.attackGroup.concat(bm.defenceGroup);
                for (var i = 0; i < allunit.length; i++)
                {
                    var theunit = allunit[i];
                    if (theunit.idea != null && theunit.idea.target == target)
                    {
                        theunit.removeIdea();
                    }
                }
            }
        }

        //物攻
        else if (vareffect == SKILLEFFECT_PHYSICDMGUP)
        {
            ske.buffStatus = SKILLEFFECT_PHYSICDMGUP;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
            if (effval < 0 && (target.hasImmunity() || target.hasMagicImmunity()))
            {
                imm = true;
            }
            if (!ske.doEffStarted && !imm) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            //如果尚未为buff增加效果则增加
            if (!ske.doEffStarted && !imm)
            {
                if (ske.buffEffVal2 == 0)
                {
                    stat_add(target, "physicDmg", effval);
                } else
                {
                    stat_add(target, "physicDmg", (1 + effval) * target.physicDmg - target.physicDmg);
                }
            }

            //特殊处理，凯的技能20401发动后，需要额外发一招 20405
            // 漩涡面麻（10890）技能20895或30895发动后 需要额外发一招20896
            if ((cfg.id == 20401 || cfg.id == 30401 || cfg.id == 20895 || cfg.id == 30895 ) && effindex == 2)   // [Ninja Rebirth] + Gai 1+ 30401 -> 30405 (B1 2026-11-15)
            {
                var skillId = 0;
                if(cfg.id == 20401 || cfg.id == 30401)
                {
                    skillId = cfg.id == 30401 ? 30405 : 20405;
                }
                else if(cfg.id == 20895 || cfg.id == 30895)
                {
                    skillId = 20896;
                }

                var lskill = new Skill(Config.skill[skillId]);
                lskill.setLevel(sk.getLevel());
                var linkaction = new BattleAction();
                linkaction.casterAction = false;
                linkaction.actor = actor;
                var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                tobj.t.addBattleAction(linkaction);
                linkaction.target = tobj.t;
                if (tobj.t.id == -1)
                {
                    BattleManager.shared().groundGrounp.push(tobj.t);
                }
                var leffv = 0;
                if (lskill.config.getValByKey("var_1_type") == 0)
                {
                    leffv = (lskill.config.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                } else
                {
                    leffv = (cfg.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                }
                var leffv2 = 0;
                if (lskill.config.getValByKey("var_2_type") == 0)
                {
                    leffv2 = (lskill.config.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                } else
                {
                    leffv2 = (cfg.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                }
                lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                lskill.effects[0].startCountPoint = timepoint;
                lskill.effects[0].removePoint = 0;
                lskill.effects[0].isactive = true;
                lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[0].buffEffVal = leffv;
                lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                lskill.effects[1].startCountPoint = timepoint;
                lskill.effects[1].removePoint = 0;
                lskill.effects[1].isactive = true;
                lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[1].buffEffVal = leffv2;

                linkaction.skill = lskill;
            }
        }

        //物防
        else if (vareffect == SKILLEFFECT_PHYSICDEFUP)
        {
            ske.buffStatus = SKILLEFFECT_PHYSICDEFUP;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
            if (effval < 0 && (target.hasImmunity() || target.hasMagicImmunity()))
            {
                imm = true;
            }
            if (!ske.doEffStarted && !imm) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            //如果尚未为buff增加效果则增加
            if (!ske.doEffStarted && !imm)
            {
                if (ske.buffEffVal2 == 0)
                {
                    stat_add(target, "physicDef", effval);
                } else
                {
                    stat_add(target, "physicDef", (1 + effval) * target.physicDef - target.physicDef);
                }
            }
        }

        //法防
        else if (vareffect == SKILLEFFECT_MAGICDEFUP)
        {
            ske.buffStatus = SKILLEFFECT_MAGICDEFUP;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
            if (effval < 0 && (target.hasImmunity() || target.hasMagicImmunity()))
            {
                imm = true;
            }
            if (!ske.doEffStarted && !imm) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            //如果尚未为buff增加效果则增加
            if (!ske.doEffStarted && !imm)
            {
                if (ske.buffEffVal2 == 0)
                {
                    stat_add(target, "magicDef", effval);
                } else
                {
                    stat_add(target, "magicDef", (1 + effval) * target.magicDef - target.magicDef);
                }
            }
        }

        //闪避
        else if (vareffect == SKILLEFFECT_DOGEUP)
        {
            //不会有闪避
        }

        //攻击速度
        else if (vareffect == SKILLEFFECT_ATTACKSPEEDUP)
        {
            ske.buffStatus = SKILLEFFECT_ATTACKSPEEDUP;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");

            if (effval < 0 && (target.hasImmunity() || target.hasMagicImmunity()))
            {
                imm = true;
            }

            if (!ske.doEffStarted && !imm) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            //如果尚未为buff增加效果则增加
            if (!ske.doEffStarted && !imm)
            {
                var oldspeed = target.attackSpeed;
                if (cfg.getValByKey("var_" + effindex + "_type") == 0)
                {
                    target.attackSpeed += effval;
                } else
                {
                    target.attackSpeed = target.attackSpeed * (1 + ske.buffEffVal);
                }

                //攻击速度改变，需要重新计算冷却时间
                if (target.roundCoolDown > 0)
                {
                    var rc = target.roundCoolDown;
                    var newrc = Math.floor(rc * (oldspeed / target.attackSpeed));
                    target.roundCoolDown = newrc;
                }
            }
        }

        //物理伤害吸收
        else if (vareffect == SKILLEFFECT_PHYSICDAMAGEABSORB)
        {
            ske.buffStatus = SKILLEFFECT_PHYSICDAMAGEABSORB;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");



            //再不斩（已觉醒）特殊，技能20061发动后，需要额外发一招 20066，等级随同20065
            if (actor.hero.has_awake && cfg.id == 20061 && effindex == 2 && actor == target)
            {
                var lskill = new Skill(Config.skill[20066]);
                lskill.setLevel(actor.hero.getSkillLevelBySkillConfigId(20065));
                var linkaction = new BattleAction();
                linkaction.casterAction = false;
                linkaction.actor = actor;
                var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                tobj.t.addBattleAction(linkaction);
                linkaction.target = tobj.t;
                if (tobj.t.id == -1)
                {
                    BattleManager.shared().groundGrounp.push(tobj.t);
                }
                var leffv = 0;
                if (lskill.config.getValByKey("var_1_type") == 0)
                {
                    leffv = (lskill.config.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                } else
                {
                    leffv = (cfg.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                }
                var leffv2 = 0;
                if (lskill.config.getValByKey("var_2_type") == 0)
                {
                    leffv2 = (lskill.config.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                } else
                {
                    leffv2 = (cfg.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                }
                lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                lskill.effects[0].startCountPoint = timepoint;
                lskill.effects[0].removePoint = 0;
                lskill.effects[0].isactive = true;
                lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[0].buffEffVal = leffv;
                lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                lskill.effects[1].startCountPoint = timepoint;
                lskill.effects[1].removePoint = 0;
                lskill.effects[1].isactive = true;
                lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[1].buffEffVal = leffv2;

                linkaction.skill = lskill;
            }
        }

        //伤害免疫
        else if (vareffect == SKILLEFFECT_DAMAGEIMMUNITY)
        {
            ske.buffStatus = nrNoImm(target, timepoint) ? 0 : SKILLEFFECT_DAMAGEIMMUNITY;   // [Ninja Rebirth] R4: đang bị chặn -> không nhận vô địch
            ske.buffEffVal = effval;

            //去除不利buff
            target.removeAllDebuff();

            //特殊处理，千人柱间的技能30881发动后，需要额外发一招 30886
            if (cfg.id == 30881 && effindex == 2)
            {
                var lskill = new Skill(Config.skill[20886]);
                lskill.setLevel(sk.getLevel());
                var linkaction = new BattleAction();
                linkaction.casterAction = false;
                linkaction.actor = actor;
                var tobj = BattleAI.shared().getTargets(bm, actor, lskill);
                tobj.t.addBattleAction(linkaction);
                linkaction.target = tobj.t;
                if (tobj.t.id == -1)
                {
                    BattleManager.shared().groundGrounp.push(tobj.t);
                }
                var leffv = 0;
                if (lskill.config.getValByKey("var_1_type") == 0)
                {
                    leffv = (lskill.config.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"));
                } else
                {
                    leffv = (cfg.getValByKey("var_1_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_1_inc"))
                }
                var leffv2 = 0;
                if (lskill.config.getValByKey("var_2_type") == 0)
                {
                    leffv2 = (lskill.config.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                } else
                {
                    leffv2 = (cfg.getValByKey("var_2_base") +
                        (lskill.getLevel() - 1) * lskill.config.getValByKey("var_2_inc"));
                }
                lskill.effects[0].buffStatus = cfg.getValByKey("var_1_effect");
                lskill.effects[0].startCountPoint = timepoint;
                lskill.effects[0].removePoint = 0;
                lskill.effects[0].isactive = true;
                lskill.effects[0].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[0].buffEffVal = leffv;
                lskill.effects[1].buffStatus = cfg.getValByKey("var_2_effect");
                lskill.effects[1].startCountPoint = timepoint;
                lskill.effects[1].removePoint = 0;
                lskill.effects[1].isactive = true;
                lskill.effects[1].doEffStarted = false; //设置false才能进行一次计算
                lskill.effects[1].buffEffVal = leffv2;
                // [Ninja Rebirth] R41: bật thêm ô 3 của 20886 (e5 choáng, time 1000) — engine gốc chỉ bật ô 1/2 nên chiêu 30881 mất choáng mỗi đòn
                if (lskill.config.getValByKey("var_3_effect"))
                {
                    lskill.effects[2].buffStatus = lskill.config.getValByKey("var_3_effect");
                    lskill.effects[2].startCountPoint = timepoint;
                    lskill.effects[2].removePoint = 0;
                    lskill.effects[2].isactive = true;
                    lskill.effects[2].doEffStarted = false;
                    lskill.effects[2].buffEffVal = lskill.config.getValByKey("var_3_base");
                }
                linkaction.skill = lskill;
            }
        }

        //沉默
        else if (vareffect == SKILLEFFECT_SILENT)
        {

            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = SKILLEFFECT_SILENT;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //反伤buff
        else if (vareffect == SKILLEFFECT_FEEDBACK)
        {
            if (!ske.doEffStarted) this.nrRefreshBuff(target, sk, cfg, ske, effindex, timepoint);   // [Ninja Rebirth] NR_REFRESH_BUFF
            ske.buffStatus = SKILLEFFECT_FEEDBACK;
            ske.buffEffVal = effval;
            //反伤类型 0:固定反伤值  1:反伤百分比
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }


        //混乱
        else if (vareffect == SKILLEFFECT_CHARM || vareffect == SKILLEFFECT_STRONGCHARM)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = vareffect;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
                target.idea = null;
            }
        }

        //重生
        else if (vareffect == SKILLEFFECT_REVIVE)
        {
            //被动这里不处理
        }

        //召唤
        else if (vareffect == SKILLEFFECT_CALL)
        {
            ske.buffStatus = SKILLEFFECT_CALL;

            var monster = MonsterUnitGenerater.gen(cfg.getValByKey("var_" + effindex + "_base"),
                cfg.getValByKey("var_" + effindex + "_inc"), sk.getLevel(), false);

            // 召唤怪物加本体属性的百分比
            if(cfg.getValByKey("var_1_up") != 0)
            {
                var precent = cfg.getValByKey("var_1_up") + (sk.getLevel() - 1) * cfg.getValByKey("var_2_up")

                monster._maxhp = monster._maxhp + actor._maxhp * precent
                monster.setHp(monster._maxhp)
                monster.physicDmg = monster.physicDmg + actor.physicDmg * precent
                monster.physicDef = monster.physicDef + actor.physicDef * precent
                monster.magicDmg = monster.magicDmg + actor.magicDmg * precent
                monster.magicDef = monster.magicDef + actor.magicDef * precent
            }

            monster.id = actor.id + NEWUNITIDBEGIN + (bm.addedId);
            bm.addedId += 20;
            monster.physicCirt = 0;
            monster.magicCirt = 0;
            monster.calledUnit = true;
            var fg = actor.getFriends(bm);
            fg.push(monster);

            var etar = actor.nearlyEnemy(bm, false, false);
            if (etar == null)
            {
                etar = actor.getEnemies(bm, false, false)[0];
            }

            monster.setCurPosition(cc.p(actor.getCurPosition().x + (
                actor.getCurPosition().x < etar.getCurPosition().x ?
                    60 : -60
            )
                , actor.getCurPosition().y));
            monster.stiffpoint = timepoint + 1000;

            ske.newUnit = monster;


            //白绝添加一个25002的buff
            if (Config.skill[25002] && monster.hero.config.id == 15261)
            {
                var ba = new BattleAction();
                ba.actor = monster;
                ba.target = monster;
                ba.skill = new Skill(Config.skill[25002]);
                ba.skill.setLevel(1);
                ba.skill.effects[0].buffStatus = Config.skill[25002].getValByKey("var_1_effect");
                ba.skill.effects[0].isactive = true;
                ba.skill.effects[0].startCountPoint = timepoint;
                ba.skill.effects[0].removePoint = _timemax_;
                ba.skill.effects[0].doEffStarted = false;
                monster.addBattleAction(ba);
            }

            EventDispatcher.shared().dispatchEvent(BattleEvent.onNewUnitJoin, timepoint, actor, sk, monster);

            var bmg = BattleManager.shared();
            if (bmg.replaydata)
            {
                bmg.replaydata.pushAction(timepoint, BattleEvent.onNewUnitJoin, [timepoint, actor, sk, monster]);
            }

        }

        //血恢复每阶段
        else if (vareffect == SKILLEFFECT_HEALPERTIME)
        {
            ske.buffStatus = SKILLEFFECT_HEALPERTIME;
            ske.buffEffVal = effval;

            if (cfg.getValByKey("var_" + effindex + "_type") == 0)
            {
                ske.dmgpertime = effval;
            } else
            {
                ske.dmgpertime = effval * actor.magicDmg;//target.getMaxHp();
            }
            ske.dmgpertimelast = efftime;
            ske.dmgpertimetype = 2;

            var perdm = 0;
            perdm = ske.dmgpertime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
            perdm = Math.floor(perdm);
            var spl = efftime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));


            target.hpresume = 0 - perdm; //治疗是负数
            target._nrHealBy = actor;   // [Ninja Rebirth] thống kê máu đã hồi
            target.hpresumeSplit = spl;
            target.hpresumeLast = timepoint + efftime;
        }

        //能量增长
        // [Ninja Rebirth] NR_POWER_ONCE: chiêu nhiều đòn (dam_times) chỉ cộng / trừ chakra ở đòn đầu mỗi mục tiêu (mặc định engine cộng dồn mỗi đòn)
        else if (vareffect == SKILLEFFECT_POWER && NR_POWER_ONCE[cfg.id] && NR_powerOnceSkip(act, cfg.id, timepoint))
        {
            ske.buffStatus = SKILLEFFECT_POWER;
        }
        else if (vareffect == SKILLEFFECT_POWER)
        {
            ske.buffStatus = SKILLEFFECT_POWER;
            //获取能量
            ske.powerGain += effval;

            //计算能量
            var realadd = target.setPower(target.getPower() + sk.effects[effindex - 1].powerGain);

            if (realadd != 0)
            {
                EventDispatcher.shared().dispatchEvent(BattleEvent.onPowerUp, timepoint, target, realadd);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onPowerUp, [timepoint, target, realadd]);
                }
                if (bmg && bmg.openlog)
                {
                    cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "(id:" + target.id + ",x:" + target.getCurPosition().x + ",y:" +
                        target.getCurPosition().y + ")】获得了 " + sk.effects[effindex - 1].powerGain + " 点能量");
                }
            }
        }

        //治疗
        else if (vareffect == SKILLEFFECT_HEAL)
        {
            ske.buffStatus = SKILLEFFECT_HEAL;

            var healtimes = 3; //治疗的法伤倍数

            //特殊处理：丁次
            if (sk.config.id == 20212)
            {
                healtimes = 1;
            }

            //特殊处理：香磷的治疗倍数为0
            if (sk.config.id == 20355)
            {
                healtimes = 0;
            }

            var amd = actor.magicDmg;
            if (acthasvl)
            {
                if (acthasvl.t == 0)
                {
                    amd += acthasvl.v;
                } else
                {
                    amd *= acthasvl.v;
                }
            }

            if (NR_HEAL_FLAT[cfg.id])
            {
                ske.heal += effval;   // [Ninja Rebirth] NR_HEAL_FLAT
            } else if (NR_HEAL_TGTMAXHP[cfg.id])
            {
                ske.heal += target.getMaxHp() * effval;   // [Ninja Rebirth] Hidan 5+ 30329: % máu tối đa của mục tiêu
            } else if (NR_HEAL_MAXHP[cfg.id])
            {
                ske.heal += actor.getMaxHp() * effval;   // [Ninja Rebirth] Suigetsu 5+: % máu tối đa của người ra chiêu
            } else if (cfg.getValByKey("var_" + effindex + "_type") == 0)
            {
                ske.heal += (amd * healtimes + effval + actor.magicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
            } else if (cfg.getValByKey("var_" + effindex + "_type") == 1)
            {
                ske.heal += (amd * healtimes * effval + actor.magicDmgAppendOnlyABattle) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
            }

            //计算血量
            var realheal = target.healHp(ske.heal, actor);
            ske.heal = realheal;
        }

        //消失
        else if (vareffect == SKILLEFFECT_DISSAPEAR)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = SKILLEFFECT_DISSAPEAR;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //定身
        else if (vareffect == SKILLEFFECT_STOP)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = SKILLEFFECT_STOP;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //法伤吸收
        else if (vareffect == SKILLEFFECT_MAGICDAMAGEABSORB)
        {
            ske.buffStatus = SKILLEFFECT_MAGICDAMAGEABSORB;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        //点燃
        else if (vareffect == SKILLEFFECT_FIRED)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }

            } else
            {
                ske.buffStatus = SKILLEFFECT_FIRED;
                ske.buffEffVal = effval;
            }
        }

        //变青蛙
        else if (vareffect == SKILLEFFECT_FROG)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = SKILLEFFECT_FROG;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //伤害附加
        else if (vareffect == SKILLEFFECT_DAMAGEAPPEND)
        {
            //被动无需这里处理
            //            ske.buffStatus = SKILLEFFECT_DAMAGEAPPEND;
            //            ske.buffEffVal = effval;
        }

        //牵引
        else if (vareffect == SKILLEFFECT_DRAG)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = cfg.getValByKey("var_" + effindex + "_effect");
                ske.pushDistance += effval;
                ske.breakcast = true;

                var dir = (actor.getCurPosition().x > target.getCurPosition().x) ? 1 : -1;
                var topos = cc.p(target.getCurPosition().x + (dir * effval), target.getCurPosition().y);

                //判断此位置是否超过施法者队伍最近目标的位置，是则以此目标+50的位置为终点(不管是否是魅惑状态均选择敌方)
                var nealytarget = target.nearlyEnemy(bm, false, true);
                if (nealytarget == null)
                {
                    nealytarget = target.getEnemies(bm, false, true)[0];
                }

                if (nealytarget == null) {
                    // 有可能是地板对象，或者是召唤出来的对象
                    if (target.id == -1) {
                        if (target.targetAppend)
                            nealytarget = target.targetAppend[0]
                    }
                }

                if (target.getCurPosition().x > nealytarget.getCurPosition().x)
                {
                    if (topos.x <= nealytarget.getCurPosition().x + DRAGDISTANCE)
                    {
                        topos.x = nealytarget.getCurPosition().x + DRAGDISTANCE;
                    }
                } else
                {
                    if (topos.x >= nealytarget.getCurPosition().x - DRAGDISTANCE)
                    {
                        topos.x = nealytarget.getCurPosition().x - DRAGDISTANCE;
                    }
                }

                //不能牵引超过施法者本身
                if (dir == 1 && topos.x > actor.getCurPosition().x)
                {
                    topos.x = actor.getCurPosition().x - DRAGDISTANCE;
                } else if (dir == -1 && topos.x < actor.getCurPosition().x)
                {
                    topos.x = actor.getCurPosition().x + DRAGDISTANCE;
                }


                //先广播击退或击飞的事件，避免视图同步位置
                EventDispatcher.shared().dispatchEvent(BattleEvent.onDrag, timepoint, target, topos);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onDrag, [timepoint, target, topos]);
                }

                //设置击飞硬直
                target.pushstiffpoint = timepoint + PUSHSTIFFTIME;

                //设置位置
                target.setCurPosition(topos);

                //打断施法
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //共生
        else if (vareffect == SKILLEFFECT_DAMAGECOPY)
        {
            //已在施法时处理
            ske.buffStatus = 0;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        else if (vareffect == SKILLEFFECT_DAMAGETOHEAL)
        {
            //被动技能，无需在这里处理
        }

        //吸血
        else if (vareffect == SKILLEFFECT_VAMPIRE)
        {
            //被动技能，无需这里处理
            // [Ninja Rebirth] chiêu chủ động có hút máu (Obito 3+ 30163, 2026-11-15 — chiêu chủ động duy nhất có hiệu ứng 32): ghi nhận thành buff có thời hạn
            ske.buffStatus = SKILLEFFECT_VAMPIRE;
            ske.buffEffVal = effval;
        }

        //不死
        else if (vareffect == SKILLEFFECT_UNDEAD)
        {
            //被动技能，无需这里处理
            // [Ninja Rebirth] chiêu chủ động gắn bất tử có thời hạn (Sakura 5+ chiêu phụ 30049, U1 2026-11-15): trong thời gian buff không chết
            ske.buffStatus = nrNoImm(target, timepoint) ? 0 : SKILLEFFECT_UNDEAD;   // [Ninja Rebirth] R4: đang bị chặn -> không nhận bất tử
            ske.buffEffVal = effval;
            ske.buffEffVal2 = efftime;
        }

        //鲛肌
        else if (vareffect == SKILLEFFECT_JIAOJI)
        {
            //被动技能无需处理
        }

        //水牢
        else if (vareffect == SKILLEFFECT_SHUILAO)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = SKILLEFFECT_SHUILAO;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //医疗查克拉（受到的伤害转移成治疗平均分配给队友）
        else if (vareffect == SKILLEFFECT_MAGICHEAL)
        {
            //被动技能，无需处理
        }

        //查克拉感知（有人发技能则为自身增加查克拉）
        else if (vareffect == SKILLEFFECT_MAGICFEEL)
        {
            //被动技能无需处理
        }

        //伤害吸收盾
        else if (vareffect == SKILLEFFECT_DAMAGESHEILD)
        {
            ske.buffStatus = SKILLEFFECT_DAMAGESHEILD;
            ske.buffEffVal = effval;

            //特殊处理，如果防御力超过9000，则只能吸收5点
            if (target.physicDef >= 9000)
            {
                ske.buffEffVal = 5;
            }
            //特殊处理，如果防御力超过9000，则只能吸收5点
            if (target.magicDef >= 9000)
            {
                ske.buffEffVal = 5;
            }

            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        //查克拉偷取
        else if (vareffect == SKILLEFFECT_MPSTEAL)
        {
            ske.buffStatus = SKILLEFFECT_MPSTEAL;
            ske.buffEffVal = effval;

            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {

                if (target.getPower() < effval)
                {
                    effval = target.getPower();
                }

                if (effval > 0)
                {
                    //扣掉查克拉
                    target.setPower(target.getPower() - effval);

                    //                //增加施法者查克拉
                    //                actor.setPower(actor.getPower()+effval);


                    EventDispatcher.shared().dispatchEvent(BattleEvent.onPowerUp, timepoint, target, -effval);
                    //                EventDispatcher.shared().dispatchEvent(BattleEvent.onPowerUp,timepoint,actor,effval);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onPowerUp, [timepoint, target, -effval]);
                        //                    bmg.replaydata.pushAction(timepoint,BattleEvent.onPowerUp,[timepoint,actor,effval]);
                    }


                    //增加查克拉需要计算弹道
                    actor.willAddPower = effval;
                    actor.willAddPowerPoint = timepoint + 1300;

                }
            }
        }


        //外道轮回（死亡后为队友回复一定量的血）
        else if (vareffect == SKILLEFFECT_WAIDAOLUNHUI)
        {
            //被动技能无需处理
        }

        //睡眠
        else if (vareffect == SKILLEFFECT_SLEEP)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = SKILLEFFECT_SLEEP;
                ske.buffEffVal = effval;
                ske.breakcast = true;
                this.breakCast(bm, target, timepoint, null);
            }
        }

        //复活敌方
        else if (vareffect == SKILLEFFECT_REVIVEENEMY)
        {
            ske.buffStatus = SKILLEFFECT_REVIVEENEMY;
            ske.buffEffVal = effval;

            var deadtarget = null;
            var fg = target.getFriends(bm);
            for (var fgi = 0; fgi < fg.length; fgi++)
            {
                if (fg[fgi].getHp() <= 0)
                {
                    deadtarget = fg[fgi];
                    break;
                }
            }

            if (deadtarget != null)
            {
                //复活的时候id为原单位加 [NEWUNITIDBEGIN] ,如果复活单位已经是复活过的，则原id复活
                var revivetarget = deadtarget.clone((deadtarget.id > NEWUNITIDBEGIN ? deadtarget.id : deadtarget.id + NEWUNITIDBEGIN + NEWUNITIHTZS));
                revivetarget.physicCirt = 0;
                revivetarget.magicCirt = 0;
                revivetarget.calledUnit = true;
                revivetarget.hero.has_awake = deadtarget.hero.has_awake;

                var sklist = revivetarget.hero.getSkills();
                // [Ninja Rebirth] Orochimaru 4+ Edo Tensei+ 30114 (người dùng chọn E1 2026-11-15): giữ chiêu ô 2 (quality 2) của ninja được hồi sinh
                var nrKeep2 = cfg.id == 30114;
                for (var i = 0; i < sklist.length; i++)
                {
                    if (sklist[i].config && sklist[i].config.id > 20000 && !(nrKeep2 && sklist[i].config.getValByKey("quality") == 2))
                    {
                        sklist.splice(i, 1);
                        i--;
                    }
                }

                revivetarget.setMaxHp(Math.floor(revivetarget.getMaxHp() * effval));
                revivetarget.setHp(revivetarget.getMaxHp());

                revivetarget.stiffpoint = timepoint + 1000;
                var eg = target.getEnemies(bm, false, true);
                eg.push(revivetarget);

                //将尸体从队伍移除
                BattleAI.shared().removeUnit(fg, deadtarget);

                ske.newUnit = revivetarget;

                //添加一个20115的buff
                if (Config.skill[20115])
                {
                    var ba = new BattleAction();
                    ba.actor = revivetarget;
                    ba.target = revivetarget;
                    ba.skill = new Skill(Config.skill[20115]);
                    ba.skill.setLevel(1);
                    ba.skill.effects[1].buffStatus = Config.skill[20115].getValByKey("var_1_effect");
                    ba.skill.effects[1].isactive = true;
                    ba.skill.effects[1].startCountPoint = timepoint;
                    ba.skill.effects[1].removePoint = 0;
                    ba.skill.effects[1].doEffStarted = false;
                    revivetarget.addBattleAction(ba);
                }



                EventDispatcher.shared().dispatchEvent(BattleEvent.onNewUnitJoin, timepoint, actor, sk, revivetarget);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onNewUnitJoin, [timepoint, actor, sk, revivetarget]);
                }
            }

        }

        //物伤每阶段
        else if (vareffect == SKILLEFFECT_PHYSICDMGPERTIME)
        {
            //检查物免buff
            var pcObj = this.physicBuffCounter(actor, target, bm, timepoint, ske.magicDmg);
            var pc = pcObj.v;

            if (pc < 0)
            {
                ske.buffStatus = 0;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 1);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 1]);
                }
            } else
            {
                ske.buffStatus = SKILLEFFECT_PHYSICDMGPERTIME;
                ske.buffEffVal = effval;

                var apd = actor.physicDmg + NR_lostHpAtk(actor);   // [Ninja Rebirth] NR_LOSTHP_ATK
                // if (acthasvl)
                // {
                //     if (acthasvl.t == 0)
                //     {
                //         apd += acthasvl.v;
                //     } else
                //     {
                //         apd *= acthasvl.v;
                //     }
                // }

                if (cfg.getValByKey("var_" + effindex + "_type") == 0)
                {
                    ske.dmgpertime = Math.max(effval + apd - pc - target.physicDef, 1);
                } else
                {
                    ske.dmgpertime = effval * (apd - pc - target.physicDef); //target.getMaxHp();
                }

                if (acthasvl)
                {
                    if (acthasvl.t == 0)
                    {
                        ske.dmgpertime += acthasvl.v;
                    } else
                    {
                        ske.dmgpertime *= acthasvl.v;
                    }
                }

                ske.dmgpertime = Math.max(ske.dmgpertime, 1);


                ske.dmgpertimelast = efftime;
                ske.dmgpertimetype = 0;

                var perpdmg = 0;
                perpdmg = ske.dmgpertime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                perpdmg = Math.floor(perpdmg);
                perpdmg = Math.max(perpdmg, 1);
                var spl = efftime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));


                target.hpresume = perpdmg;
                target.hpresumeSplit = spl;
                target.hpresumeLast = timepoint + efftime;
                target.hpresumeJump = (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                target.hpresumeIsPhysicDmg = true;
                target.hpresumefromAction = act;
            }
        }

        //法伤每阶段
        else if (vareffect == SKILLEFFECT_MAGICDMGPERTIME)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = SKILLEFFECT_MAGICDMGPERTIME;
                ske.buffEffVal = effval;


                var amd = actor.magicDmg;
                // if (acthasvl)
                // {
                //     if (acthasvl.t == 0)
                //     {
                //         amd += acthasvl.v;
                //     } else
                //     {
                //         amd *= acthasvl.v;
                //     }
                // }

                var permdmg = 0;
                if (cfg.getValByKey("var_" + effindex + "_type") == 0)
                {
                    ske.dmgpertime = Math.max(effval + amd - mc - target.magicDef, 1);
                } else
                {
                    ske.dmgpertime = effval * (amd - mc - target.magicDef); //effval * target.getMaxHp();
                }

                if (acthasvl)
                {
                    if (acthasvl.t == 0)
                    {
                        ske.dmgpertime += acthasvl.v;
                    } else
                    {
                        ske.dmgpertime *= acthasvl.v;
                    }
                }

                ske.dmgpertime = Math.max(ske.dmgpertime, 1);

                ske.dmgpertimelast = efftime;
                ske.dmgpertimetype = 1;


                permdmg = (ske.dmgpertime) / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                permdmg = Math.floor(permdmg);
                permdmg = Math.max(1, permdmg);
                var spl = efftime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));


                target.hpresume = permdmg;
                target.hpresumeSplit = spl;
                target.hpresumeLast = timepoint + efftime;
                target.hpresumeJump = (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                target.hpresumeIsPhysicDmg = false;
                target.hpresumefromAction = act;

                //如果施法者有附加伤害，则需要在每个伤害后面附加该伤害的算数平均值
                var ssske = actor.hasDamageAppend();
                if (ssske)
                {
                    var allappend = ssske.buffEffVal;
                    var perappdm = allappend / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));

                    if (target.hero.config.id == "16301")
                    {
                        //三尾仅受1点伤害
                        allappend = (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
                    }

                    target.hpresumeByAppend = perappdm;

                    actor.dmgTotal += allappend;
                }
            }
        }


        //能量回复每阶段
        else if (vareffect == SKILLEFFECT_POWERPERTIME)
        {
            ske.buffStatus = SKILLEFFECT_POWERPERTIME;
            ske.buffEffVal = effval;

            if (cfg.getValByKey("var_" + effindex + "_type") == 0)
            {
                ske.dmgpertime = effval;
            } else
            {
                ske.dmgpertime = effval * target.getMaxPower();
            }
            ske.dmgpertimelast = efftime;
            ske.dmgpertimetype = 3;

            var permdmg = 0;
            permdmg = ske.dmgpertime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));
            permdmg = Math.floor(permdmg);
            var spl = efftime / (cfg.getValByKey("dam_times") <= 0 ? 1 : cfg.getValByKey("dam_times"));


            target.mpresume = 0 - permdmg;
            target.mpresumeSplit = spl;
            target.mpresumeLast = timepoint + efftime;
            target.mpresumefromAction = act;
        }

        else if (vareffect == SKILLEFFECT_DMGUPWHENKILL)
        {
            //被动技能无需处理
        }



        //斩杀
        else if (vareffect == SKILLEFFECT_KILL)
        {
            ske.buffStatus = SKILLEFFECT_KILL;
            ske.buffEffVal = effval;

            var per = target.getHp() / target.getMaxHp();

            if (target.hero.config.type == Hero.TROOP_TAIL)
            {
                effval = effval / 2;
            }

            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (per <= effval && mc != -2 && !NR_isPctBoss(target))   // [Ninja Rebirth] boss Kaguya miễn kết liễu
            {
                target.takenTotal += target.getHp();   // [Ninja Rebirth] thống kê: kết liễu
                target.setHp(0);
                var dmg = 99999;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onHeal, timepoint, target, Math.floor(dmg));

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onHeal, [timepoint, target, Math.floor(dmg)]);
                }

                if (bmg && bmg.openlog)
                {
                    cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "(id:" + target.id + ",x:" + target.getCurPosition().x + ",y:" + target.getCurPosition().y + ")】受到了 ==" + Math.abs(dmg) + "== 点伤害(被斩杀）");
                }


                //如果角色有不死buff则去掉不死buff
                var theske = target.hasRevie();
                if (theske && theske.buffStatus == SKILLEFFECT_REVIVE)
                {
                    theske.buffStatus = 0;
                    theske.removePoint = timepoint;
                }
            }
        }



        //解印
        else if (vareffect == SKILLEFFECT_JIEYIN)
        {
            //被动技能无需处理
        }


        //打掉查克拉
        else if (vareffect == SKILLEFFECT_POWERKILL)
        {
            //被动无需处理
        }


        //治疗效果
        else if (vareffect == SKILLEFFECT_HEALEFFECT)
        {
            ske.buffStatus = SKILLEFFECT_HEALEFFECT;
            ske.buffEffVal = effval;
            //效果类型 0:固定反伤值  1:反伤百分比
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        //能量收集限制
        else if (vareffect == SKILLEFFECT_POWERLIMIT)
        {
            ske.buffStatus = SKILLEFFECT_POWERLIMIT;
            ske.buffEffVal = effval;
            //效果类型 0:固定反伤值  1:反伤百分比
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        //buff抑制
        else if (vareffect == SKILLEFFECT_BUFFLIMIT)
        {
            //buff效果限制
            ske.buffStatus = SKILLEFFECT_BUFFLIMIT;
            ske.buffEffVal = effval;

            if (target.hasMagicImmunity() || target.hasImmunity())
            {
                ske.buffStatus = 0;
                ske.buffEffVal = 0;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                //最大血量
                var maxhpobj = target.hasBuff(SKILLEFFECT_MAXHP);
                if (maxhpobj && maxhpobj.ske.buffEffVal > 0)
                {
                    var ohp = target.getHp();
                    this.resumeBuff(target, maxhpobj.ske, timepoint, maxhpobj.sk);
                    var nhp = target.getHp();
                    maxhpobj.ske.isactive = false;
                    maxhpobj.ske.limited = true;
                    maxhpobj.ske.maxhpresume = (ohp - nhp);
                }

                //物攻
                var phatk = target.hasBuff(SKILLEFFECT_PHYSICDMGUP);
                if (phatk && phatk.ske.buffEffVal > 0)
                {
                    var ov = target.physicDmg;
                    this.resumeBuff(target, phatk.ske, timepoint, phatk.sk);
                    var nv = target.physicDmg;
                    phatk.ske.isactive = false;
                    phatk.ske.limited = true;
                    phatk.ske.pdmgresume = (ov - nv);
                }

                //物防
                var phdef = target.hasBuff(SKILLEFFECT_PHYSICDEFUP);
                if (phdef && phdef.ske.buffEffVal > 0)
                {
                    var ov = target.physicDef;
                    this.resumeBuff(target, phdef.ske, timepoint, phdef.sk);
                    var nv = target.physicDef;
                    phdef.ske.isactive = false;
                    phdef.ske.limited = true;
                    phdef.ske.pdefresume = (ov - nv);
                }

                //法攻
                var mgdmg = target.hasBuff(SKILLEFFECT_MAGICDMGUP);
                if (mgdmg && mgdmg.ske.buffEffVal > 0)
                {
                    var ov = target.magicDmg;
                    this.resumeBuff(target, mgdmg.ske, timepoint, mgdmg.sk);
                    var nv = target.magicDmg;
                    mgdmg.ske.isactive = false;
                    mgdmg.ske.limited = true;
                    mgdmg.ske.mdmgresume = (ov - nv);
                }

                //法防
                var mgdef = target.hasBuff(SKILLEFFECT_MAGICDEFUP);
                if (mgdef && mgdef.ske.buffEffVal > 0)
                {
                    var ov = target.magicDef;
                    this.resumeBuff(target, mgdef.ske, timepoint, mgdef.sk);
                    var nv = target.magicDef;
                    mgdef.ske.isactive = false;
                    mgdef.ske.limited = true;
                    mgdef.ske.mdefresume = (ov - nv);
                }

                //攻击速度
                var atkspd = target.hasBuff(SKILLEFFECT_ATTACKSPEEDUP);
                if (atkspd && atkspd.ske.buffEffVal > 0)
                {
                    var ov = target.attackSpeed;
                    this.resumeBuff(target, atkspd.ske, timepoint, atkspd.sk);
                    var nv = target.attackSpeed;
                    atkspd.ske.isactive = false;
                    atkspd.ske.limited = true;
                    atkspd.ske.atkspresume = (ov - nv);
                }


                var thebuff = null;

                //物伤吸收
                thebuff = target.hasBuff(SKILLEFFECT_PHYSICDAMAGEABSORB);
                if (thebuff && thebuff.ske.buffEffVal > 0)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }

                //法伤吸收
                thebuff = null;
                thebuff = target.hasBuff(SKILLEFFECT_MAGICDAMAGEABSORB);
                if (thebuff && thebuff.ske.buffEffVal > 0)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }

                //盾
                thebuff = null;
                thebuff = target.hasBuff(SKILLEFFECT_DAMAGESHEILD);
                if (thebuff)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }


                //复活敌方
                thebuff = null;
                thebuff = target.hasBuff(SKILLEFFECT_REVIVEENEMY);
                if (thebuff)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }

                //能量限制
                thebuff = null;
                thebuff = target.hasBuff(SKILLEFFECT_POWERLIMIT);
                if (thebuff)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }


                //能量限制
                thebuff = null;
                thebuff = target.hasBuff(SKILLEFFECT_HEALEFFECT);
                if (thebuff)
                {
                    thebuff.ske.isactive = false;
                    thebuff.ske.limited = true;
                }
            }
        }


        //数值抑制
        else if (vareffect == SKILLEFFECT_VALUELIMIT)
        {
            ske.buffStatus = SKILLEFFECT_VALUELIMIT;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }

        //伤害收集
        else if (vareffect == SKILLEFFECT_DMGCOLLECTER)
        {
            ske.buffStatus = SKILLEFFECT_DMGCOLLECTER;
            ske.buffEffVal = effval;
            ske.buffEffVal2 = cfg.getValByKey("var_" + effindex + "_type");
        }


        //抱拉（把目标拉到自己身后）
        else if (vareffect == SKILLEFFECT_HUGDRAG)
        {
            //检查魔免buff
            var mc = (this.magicBuffCounter(actor, target, bm, timepoint, ske.magicDmg)).v;

            if (mc == -1 || mc == -2)
            {
                ske.buffStatus = 0;
                ske.isactive = false;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 2);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 2]);
                }
            } else
            {
                ske.buffStatus = cfg.getValByKey("var_" + effindex + "_effect");
                ske.breakcast = true;

                var dir = (actor.getCurPosition().x > target.getCurPosition().x) ? 1 : -1;
                var topos = cc.p(actor.getCurPosition().x + (dir * 90), actor.getCurPosition().y);


                //设置击飞硬直
                target.pushstiffpoint = timepoint + PUSHSTIFFTIME / 4;

                //设置位置
                target.setCurPosition(topos);

                //打断施法
                this.breakCast(bm, target, timepoint, null);
            }
        }


        else if (vareffect == SKILLEFFECT_SHANBI)
        {
            //被动技能无需处理
        }

        else if (vareffect == SKILLEFFECT_PHYSICCRIT)
        {
            //被动技能无需处理
            if (NR_ACTIVE_CRIT[cfg.id]) { ske.buffStatus = SKILLEFFECT_PHYSICCRIT; ske.buffEffVal = effval; }   // [Ninja Rebirth] chỉ chiêu trong bảng (không đổi 40851 / 40861)
        }

        else if (vareffect == SKILLEFFECT_MAGICCRIT)
        {
            //被动技能无需处理
            if (NR_ACTIVE_CRIT[cfg.id]) { ske.buffStatus = SKILLEFFECT_MAGICCRIT; ske.buffEffVal = effval; }   // [Ninja Rebirth] chỉ chiêu trong bảng (không đổi 40851 / 40861)
        }

        //致死打击
        else if (vareffect == SKILLEFFECT_LETHAL)
        {
            //如果已有致死buff，则刷新旧buff并且叠加一层
            ske.buffStatus = SKILLEFFECT_LETHAL;
            //ske.buffEffVal2 = 1;
            //var hasbuff = target.hasLethal(sk);
            //if(hasbuff != null){
            //    hasbuff.ske.buffEffVal2 += 1;
            //    hasbuff.ske.removePoint = 0;
            //    this.setSkillEndTime(hasbuff.sk,efftime,effindex,target,timepoint);
            //
            //    //该效果不再计算
            //    ske.buffEffVal2 = 0;
            //    ske.doEffStarted = true;
            //    ske.removePoint = 1;
            //    ske.isactive = false;
            //}
        }
        // 主动解印
        else if(vareffect == SKILLEFFECT_ACTIVE){
            if(target.id == actor.id){
                target.removeAllDebuff()
            }
            else{

                //解印几率
                var rate = (cfg.getValByKey("var_1_base") + (sk.getLevel() - 1) * cfg.getValByKey("var_1_inc")) * 100;
                var rdn = target.getRdn(100);
                if(rdn < rate){
                    target.removeAllDebuff()
                }

            }

        }
        // 破除无敌
        else if(vareffect == SKILLEFFECT_BREAK_IMMUNITY){
            if(target.hasDamageImmunity()){
                target.removeDamageImmunityBuff();
            }
            if (NR_NO_IMMUNE[cfg.id] && target.id > 0)   // [Ninja Rebirth] R4
            {
                target._nrNoImm = timepoint + NR_NO_IMMUNE[cfg.id];
            }
        }




        //计算该技能持续时间并设置进技能影响
        if (!ske.doEffStarted && !imm)
        {
            this.setSkillEndTime(sk, efftime, effindex, target, timepoint);
        }

        //检查是否被击杀，如果是则为施法者增加能量30点
        if (target.id > 0 && target.getHp() <= 0 && !target.powerSended)
        {
            var add = target.hero.config.dead_power || 30
            var realadd = actor.setPower(actor.getPower() + add);

            target.powerSended = true;

            // 检查目标是否有重生，有则复活并将buff设置为消失，持续1秒
            var hasrevie = target.hasRevie();
            if (hasrevie != null)
            {
                // 广播一条假死信息
                EventDispatcher.shared().dispatchEvent(BattleEvent.onPretendDead, timepoint, target);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onPretendDead, [timepoint, target]);
                }

                if (bmg && bmg.openlog)
                {
                    cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "】已假死");
                }

                var durTime = (hasrevie.skillid == 20326) ? 3000 : 1000
                var dmgmaked = target.dmgTotal;
                hasrevie.startCountPoint = 0;
                target.reset(true);
                target.dmgTotal = dmgmaked;
                target.stiffpoint += timepoint + durTime;

                if (hasrevie.buffEffVal2 == 0)
                {
                    target.setHp(hasrevie.buffEffVal);
                } else
                {
                    target.setHp(hasrevie.buffEffVal * target.getMaxHp());
                }
                hasrevie.revive = true;

                // 重生后直接改变buff为消失buff，持续一秒
                hasrevie.startCountPoint = 0;
                hasrevie.removePoint = timepoint + durTime;
                hasrevie.isactive = true;
                hasrevie.doEffStarted = true;
                hasrevie.buffStatus = SKILLEFFECT_DISSAPEAR;

                var ba = new BattleAction();
                ba.actor = target;
                ba.target = target;
                ba.skill = new Skill(Config.skill[hasrevie.skillid]);
                ba.skill.effects[0] = hasrevie;
                target.addBattleAction(ba);
            }

            // 打断该施法者的施法
            this.breakCast(bm, target, timepoint, null);

            // 飞段觉醒 复活造成伤害
            if(hasrevie != null &&
                hasrevie.skillid == 20326)
            {
                var cfg = Config.skill[20327];
                var eg = target.getAliveEnemy(BattleManager.shared().battleModle, false, true);
                var egall = eg.slice(0);
                var castaction = new BattleAction();
                castaction.casterAction = true;
                castaction.actor = target;
                if (eg == null || eg.length == 0)
                {
                    eg = target.getEnemies(bm, false, true);
                }
                castaction.target = eg[0];
                eg.splice(0, 1);
                castaction.appendTargets = eg;
                castaction.skill = new Skill(cfg);

                EventDispatcher.shared().dispatchEvent(BattleEvent.onCast, timepoint, target, castaction);
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onCast, [timepoint, target, castaction]);
                }

                // 添加第四个技能
                var list = []
                list.push(target.hero.getSkillBySkillConfigId(20324))
                list.push(target.hero.getSkillBySkillConfigId(20323))
                target.addTacticValue()
                target.addPassiveActionByList(list)

                var ba = new BattleAction();
                ba.actor = target;
                ba.skill = new Skill(cfg);
                ba.skill.setLevel(target.findSkillByConfigId(20326).getLevel());
                ba.appendTargets = null;
                ba.casterAction = false;
                // 生成一个或多个SkillEffect用于计算buff产生的效果
                var sk = ba.skill;
                for (var k = 1; k <= 3; k++)
                {
                    var cfg = sk.config;
                    if (cfg.getValByKey("var_" + k + "_effect") > 0)
                    {
                        var effval = 0;
                        if (cfg.getValByKey("var_" + k + "_type") == 0)
                        {
                            effval = (cfg.getValByKey("var_" + k + "_base") + (sk.getLevel() - 1) * cfg.getValByKey("var_" + k + "_inc"));
                        } else
                        {
                            effval = (cfg.getValByKey("var_" + k + "_base") + (sk.getLevel() - 1) * cfg.getValByKey("var_" + k + "_inc"));
                        }

                        var efftime = 0;
                        efftime = (cfg.getValByKey("time") + (sk.getLevel() - 1) * cfg.getValByKey("time_inc"));

                        var ske = BattleSkillEffect.newOneUnit();
                        ske.buffStatus = cfg.getValByKey("var_" + k + "_effect");
                        var dt = sk.config.getValByKey("dam_time");
                        if (dt > 10000 && dt < 20000)
                        {
                            dt -= 10000;
                        }
                        if (dt > 20000)
                        {
                            dt -= 20000;
                        }
                        ske.startCountPoint = timepoint + dt;
                        ske.removePoint = 0;
                        ske.isactive = true;
                        ske.doEffStarted = false; //设置false才能进行一次计算
                        ske.buffEffVal = effval;
                        sk.effects[k - 1] = ske;
                    }
                }

                for (var kk = 0; kk < egall.length; kk++)
                {
                    if (ba.target == null)
                    {
                        ba.target = egall[kk];
                    }
                    var baclone = ba.clone();
                    baclone.target = egall[kk];
                    egall[kk].addBattleAction(baclone);
                }
            }

            if (realadd > 0)
            {
                EventDispatcher.shared().dispatchEvent(BattleEvent.onPowerUp, timepoint, actor, add);
                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onPowerUp, [timepoint, actor, add]);
                }

                if (bmg && bmg.openlog)
                {
                    cc.log("[" + timepoint + "] >>【" + actor.hero.config.name + "(id:" + actor.id + ",x:" + actor.getCurPosition().x + ",y:" +
                        actor.getCurPosition().y + ")】获得了 30(击杀" + target.hero.config.name + "id:" + target.id + "奖励) 点能量");
                }
            }
        }

        //累计总伤害
        if (ske.physicDmg > 0)
        {
            actor.dmgTotal += ske.physicDmg;
        }
        if (ske.magicDmg > 0)
        {
            actor.dmgTotal += ske.magicDmg;
        }

        ske.doEffStarted = true;

        //如果目标免疫，则直接设置action过期
        if (imm)
        {
            ske.doEffStarted = false;
            ske.isactive = false;
            ske.removePoint = 1;
        }

        //增加被打击者能量,仅第一层effect,及不益action产生能量
        if (effindex == 1 && !act.isCopyAction && cfg.getValByKey("type") != SKILLTYPE_PASSIVE && ske.immunityType == 0
            && (
                vareffect == SKILLEFFECT_PHYSICDAMAGE ||
                vareffect == SKILLEFFECT_MAGICDAMAGE ||
                vareffect == SKILLEFFECT_FIREDAMAGE ||
                vareffect == SKILLEFFECT_PHYSICDMGPERTIME ||
                vareffect == SKILLEFFECT_MAGICDMGPERTIME
            )
        )
        {
            //        target.setPower(target.getPower()+5);
            target.setPower(target.getPower() + 4);
        }

        return act;
    },

    /**
     * 计算技能的持续时间
     * @param sk
     * @param last
     * @param effindex
     * @param unit
     * @param timepoint
     */
    setSkillEndTime: function(sk, last, effindex, unit, timepoint) {
        var skcef = sk.config.getValByKey("var_" + effindex + "_effect");

        if ((last == 0 && sk.effects[effindex - 1].removePoint == 0) || (
            skcef == SKILLEFFECT_PHYSICDAMAGE ||
            skcef == SKILLEFFECT_MAGICDAMAGE ||
            skcef == SKILLEFFECT_HEAL ||
            skcef == SKILLEFFECT_FIREDAMAGE ||
            skcef == SKILLEFFECT_POWER ||
            skcef == SKILLEFFECT_MPSTEAL ||
            skcef == SKILLEFFECT_SHUANGSHIQUAN ||
            skcef == SKILLEFFECT_DRAG ||
            skcef == SKILLEFFECT_PUSH ||
            skcef == SKILLEFFECT_KNOCFLY
        ))
        {
            //非持续技能，结束时间等于开始时间
            sk.effects[effindex - 1].removePoint = sk.effects[effindex - 1].startCountPoint;
        } else if (sk.effects[effindex - 1].removePoint == 0)
        {
            //持续技能，结束时间等于开始加维持时间
            var hmi = false;
            // [Ninja Rebirth] miễn chakra (khiên nước Terumi Mei 20453 / 30453…) chỉ chặn buff từ chiêu nhắm kẻ địch; chiêu nhắm đồng đội
            // (tăng tốc Oonoki, Băng Kính Haku, Khiên Giấy Konan…) vẫn gắn được — người dùng chọn P1 2026-11-24
            if (sk.config.getValByKey("arng") != SKILLARNG_SELF && !NR_FRIEND_ARNG[sk.config.getValByKey("arng")])
            {
                hmi = unit.hasMagicImmunity();
            }

            //无敌类型的技能无视魔免
            if (sk.config.getValByKey("var_1_effect") == SKILLEFFECT_DAMAGEIMMUNITY
                || sk.config.getValByKey("var_2_effect") == SKILLEFFECT_DAMAGEIMMUNITY
                || sk.config.getValByKey("var_3_effect") == SKILLEFFECT_DAMAGEIMMUNITY
            )
            {
                hmi = false;
            }

            if (hmi && hmi != sk.effects[effindex - 1])
            {
                //检查目标是否有魔免，有则不上此buff
                sk.effects[effindex - 1].removePoint = 1;
                sk.effects[effindex - 1].isactive = false;
            } else
            {
                sk.effects[effindex - 1].removePoint = sk.effects[effindex - 1].startCountPoint + last;
                //广播buff开始
                if (effindex > 1 && sk.effects[effindex - 1].isactive && sk.effects[effindex - 1].immunityType == 0)
                {
                    //第一个效果不会是buff
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onBuffStart, timepoint, unit, sk);

                    var bmg = BattleManager.shared();
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onBuffStart, [timepoint, unit, sk]);
                    }
                    if (bmg && bmg.openlog)
                    {
                        cc.log("[" + timepoint + "] >>【" + unit.hero.config.name + "(id:" + unit.id + ",x:" + unit.getCurPosition().x + ",y:" + unit.getCurPosition().y + ")】受到了技能 ==" + sk.config.name + "== 的BUFF影响");
                    }
                }
            }

        }
    },

    /**
     * 计算从发招到目标中招的间隔时间
     * @param actor
     * @param target
     * @param configskill
     * @returns {*}
     */
    getSkillDelayDamtime: function(actor, target, configskill) {
        /*
         *  延时说明  <10000 表示延时时间
         *           >10000 <20000 轨迹技能，表示准备时间
         *           >20000 无法被打断的技能，表示延时时间
         * */


        var rtn = configskill.getValByKey("dam_time");
        var cfgske = Config.skillEffect[configskill.id];

        var ls = LOCUSSPEED;
        if (cfgske)
        {
            ls = cfgske.fly_speed;
        }

        if (configskill.getValByKey("dam_time") >= 10000 && configskill.getValByKey("dam_time") < 20000)
        {
            //轨迹技能，需要计算轨迹飞行时间
            var distance = Math.abs(actor.getCurPosition().x - target.getCurPosition().x);
            var locustime = distance / ls * 1000;
            rtn = configskill.getValByKey("dam_time") + locustime - 10000;
        }
        if (configskill.getValByKey("dam_time") > 20000)
        {
            //无法打断的技能
            rtn = configskill.getValByKey("dam_time") - 20000;
        }
        return rtn;
    },

    /**
     * 打断施法者的施法
     * @param bm
     * @param caster
     * @param timepoint
     * @param act
     */
    breakCast: function(bm, caster, timepoint, act) {
        var rtn = null;
        var alltarget = bm.attackGroup.concat(bm.defenceGroup);
        var bmg = BattleManager.shared();
        if (bmg.groundGrounp && bmg.groundGrounp.length > 0)
        {
            alltarget = alltarget.concat(bmg.groundGrounp);
        }

        if (act != null)
        {
            //当被打断单位正在蓄力时，不播放受击动作（由伤害带来的打断）
            if (caster.skillcatagroy == SKILLCATAGORY_LAST)
            {
                act.breakcast = false;
            } else
            {
                act.breakcast = true;
            }
        } else
        {
            //如果是buff带来的打断，需要清除动作
            if (caster.inSkillPowerStatus)
            {
                caster.resetSkillGrow();
            }
            if (caster.inSkillGuildStatus)
            {
                caster.resetSkillGuild();
            }
        }

        //蓄力状态受击（非buff影响 act!=null），直接发招且进入受击硬直，非蓄力状态打断施法者想法
        if (caster.inSkillPowerStatus && act != null)
        {
            caster.skillcatagroyMaxTo = timepoint;
        } else
        {
            caster.removeIdea();
        }


        if (caster.movingToTarget)
        {
            caster.stopMove();
        }

        //遍历所有单位，查找单位身上该施法者的技能效果，如果尚未产生则打断产生
        for (var i = 0; i < alltarget.length; i++)
        {
            var target = alltarget[i];


            // -2 是因为需要判断是否有持续效果的技能 -1:hpresumefromAction, -2mpresumefromAction
            for (var j = -2; j < target.actions.length; j++)
            {

                var action = null;
                if (j >= 0 && j < target.actions.length)
                {
                    action = target.actions[j];
                } else if (j == -1)
                {
                    action = target.hpresumefromAction;
                } else if (j == - 2)
                {
                    action = target.mpresumefromAction;
                }

                if (action == null)
                {
                    continue;
                }

                //如果该动作是由施法者产生
                if (action.actor == caster)
                {
                    var skill = action.skill;
                    //该类型技能无法打断 20000+延时时间
                    if (skill.config.getValByKey("dam_time") >= 20000)
                    {
                        continue;
                    }

                    //特殊：香磷的恢复技能无法打断
                    if (skill.config.id == 20355)
                    {
                        continue;
                    }

                    if (NR_NOBREAK_ALWAYS[skill.config.id])   // [Ninja Rebirth] NR_NOBREAK_ALWAYS
                    {
                        continue;
                    }
                    // [Ninja Rebirth] NR_NOBREAK_ROUND: Kisame 5+ tung do máu thấp — không bị ngắt trong lượt đó
                    if (NR_NOBREAK_ROUND[skill.config.id] && caster._nrNoBreakRound !== undefined && caster._nrNoBreakRound === caster.getRound())
                    {
                        continue;
                    }
                    //特殊：飞段复活技能无法打断 — [Ninja Rebirth] + Hidan 5+ 30326 (2026-11-15)
                    if (skill.config.id == 20326 || skill.config.id == 30326)
                    {
                        continue;
                    }

                    var rmthisact = false;
                    for (var k = 0; k < skill.effects.length; k++)
                    {
                        var effect = skill.effects[k];
                        //如果尚未产生效果才打断
                        if (effect.startCountPoint && !effect.doEffStarted)
                        {
                            //
                            var timelessed = effect.startCountPoint - timepoint;

                            //如果尚未激活的话，需要判断是否是轨迹技能，是则需要判断飞行道具是否已飞出
                            if (skill.config.getValByKey("dam_time") > 10000 && skill.config.getValByKey("dam_time") < 20000)
                            {
                                //飞行道具,判断道具是否已飞出
                                //计算飞行道具的飞行时间
                                var distance = Math.abs(caster.getCurPosition().x - target.getCurPosition().x);

                                var ls = LOCUSSPEED;

                                var cfgske = Config.skillEffect[skill.config.id];
                                if (cfgske)
                                {
                                    ls = cfgske.fly_speed;
                                }

                                var flyingtime = distance / ls * 1000;

                                //如果当前时间点 比 影响时间点去掉飞行时间的点（开始飞行时间点）靠前，说明尚未飞行，则打断
                                if (timepoint < (effect.startCountPoint - flyingtime))
                                {
                                    if (j > 0 && j < target.actions.length && j >= 0)
                                    {
                                        rmthisact = true;
                                    } else if (j == -1)
                                    {
                                        target.hpresume = 0;
                                        target.hpresumeLast = 0;
                                        target.hpresumeSplit = 0;
                                        target.hpresumeCD = 0;
                                        target.hpresumefromAction = null;
                                    } else if (j == -2)
                                    {
                                        target.mpresume = 0;
                                        target.mpresumeLast = 0;
                                        target.mpresumefromAction = null;
                                        target.mpresumeSplit = 0;
                                        target.mpresumeCD = 0;
                                    }
                                    EventDispatcher.shared().dispatchEvent(BattleEvent.onBreakCast, timepoint, caster);

                                    if (bmg.replaydata)
                                    {
                                        bmg.replaydata.pushAction(timepoint, BattleEvent.onBreakCast, [timepoint, caster]);
                                    }
                                    rtn = skill;
                                }
                            } else
                            {
                                //非飞行道具，打断
                                if (j >= 0)
                                {
                                    rmthisact = true;
                                } else if (j == -1)
                                {
                                    target.hpresume = 0;
                                    target.hpresumeLast = 0;
                                    target.hpresumeSplit = 0;
                                    target.hpresumeCD = 0;
                                    target.hpresumefromAction = null;
                                } else if (j == -2)
                                {
                                    target.mpresume = 0;
                                    target.mpresumeLast = 0;
                                    target.mpresumefromAction = null;
                                    target.mpresumeSplit = 0;
                                    target.mpresumeCD = 0;
                                }
                                EventDispatcher.shared().dispatchEvent(BattleEvent.onBreakCast, timepoint, caster);

                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onBreakCast, [timepoint, caster]);
                                }

                                rtn = skill;
                                if (action.isCopyAction || action.isCloneAction)
                                {
                                    rtn = null;
                                }
                            }
                        } else
                        {
                            //如果已产生效果，则需要判断技能是否是读条技能，是则打断
                            if (skill.config.getValByKey("category") == SKILLCATAGORY_GUIDE)
                            {
                                EventDispatcher.shared().dispatchEvent(BattleEvent.onBuffEnd, timepoint, target, skill);

                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onBuffEnd, [timepoint, target, skill]);
                                }

                                if (j < target.actions.length && j >= 0)
                                {
                                    rmthisact = true;
                                } else if (j == -1)
                                {
                                    target.hpresume = 0;
                                    target.hpresumeLast = 0;
                                    target.hpresumeSplit = 0;
                                    target.hpresumeCD = 0;
                                    target.hpresumefromAction = null;
                                } else if (j == -2)
                                {
                                    target.mpresume = 0;
                                    target.mpresumeLast = 0;
                                    target.mpresumefromAction = null;
                                    target.mpresumeSplit = 0;
                                    target.mpresumeCD = 0;
                                }

                                EventDispatcher.shared().dispatchEvent(BattleEvent.onBreakCast, timepoint, caster);

                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onBreakCast, [timepoint, caster]);
                                }

                                EventDispatcher.shared().dispatchEvent(BattleEvent.onSkillGuildEnd, timepoint, caster, action);

                                if (bmg.replaydata)
                                {
                                    bmg.replaydata.pushAction(timepoint, BattleEvent.onSkillGuildEnd, [timepoint, caster, action]);
                                }

                                caster.inSkillGuildStatus = false;
                                caster.skillguildTo = 0;
                            }

                        }
                    }

                    if (rmthisact)
                    {
                        target.actions.splice(j, 1);
                        j--;
                        if (bmg && bmg.openlog)
                        {
                            cc.log("[" + timepoint + "]" + caster.hero.config.name + "的技能[" + skill.config.name + "]被打断了");
                        }
                    }
                }
            }
        }

        return rtn;
    },

    /**
     * 检查是否有物理相关的buff
     * @param actor
     * @param target
     * @param bm
     * @param timepoint
     * @param damage
     * @return -1 物理免疫 0无相关buff  >0 物理免伤或防御增长
     */
    physicBuffCounter: function(actor, target, bm, timepoint, damage) {
        var rtn = 0;
        var needsp = true;
        if (target.actions.length == 0)
        {
            return 0;
        }
        var iswudi = false;
        var isimmunity = false;
        var allxishou = false;

        var changeEff = [];     //需要变更数值的buff,在确定没有无敌的情况下最终一起计算
        var changeEffVal = [];

        var hasBufflimit = target.hasBuffLimit();

        for (var i = 0; i < target.actions.length; i++)
        {
            var ac = target.actions[i];
            var sk = ac.skill;
            for (var j = 0; j < sk.effects.length; j++)
            {
                var ske = sk.effects[j];

                if (!ske.isactive)
                {
                    continue;
                }

                if (ske.buffStatus == SKILLEFFECT_DAMAGEIMMUNITY || ske.buffStatus == SKILLEFFECT_DISSAPEAR)
                {
                    iswudi = true;
                    ske.immunityType = 3;
                    isimmunity = true;
                    break;
                }


                if (ske.buffStatus == SKILLEFFECT_PHYSICDAMAGEABSORB && ske.buffEffVal2 == 1 && ske.buffEffVal == 1)
                {
                    isimmunity = true;
                    ske.immunityType = 1;
                    break;
                }

                //没有物理免疫的情况下计算其他buff
                if (!isimmunity && !hasBufflimit)
                {
                    //物防buff 或 物免伤buff
                    if (ske.buffStatus == SKILLEFFECT_PHYSICDAMAGEABSORB)
                    {
                        var num;
                        if (ske.buffEffVal2 == 0)
                        {
                            num = ske.buffEffVal;
                            needsp = true;
                        } else
                        {
                            num = ske.buffEffVal * damage;
                            needsp = false;
                        }
                        var dm = sk.config.getValByKey("dam_times");
                        rtn += (num / (dm == 0 ? 1 : dm));

                        if (num > 0)
                        {
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 5);

                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 5]);
                            }
                        }
                    }

                    if (ske.buffStatus == SKILLEFFECT_DAMAGESHEILD)
                    {
                        EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 4);
                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 4]);
                        }

                        //如果是伤害吸收，则需要减掉盾的hp
                        if (damage < ske.buffEffVal)
                        {
                            //如果盾的血大于伤害，则返回全部吸收
                            rtn = damage;
                            changeEff.push(ske);
                            changeEffVal.push(ske.buffEffVal - damage);
                            allxishou = true;
                            break;
                        } else
                        {
                            //如果盾的血量无法支持全部吸收，则减掉当前盾的免伤
                            rtn += ske.buffEffVal;

                            //伤害仅剩下去掉免伤的部分
                            damage -= ske.buffEffVal;

                            changeEff.push(ske);
                            changeEffVal.push(0);
                        }

                    }
                }
            }
        }

        rtn = Math.ceil(rtn);

        if (isimmunity)
        {
            rtn = -1;
            if (iswudi)
            {
                rtn = -2;
            }
        } else
        {
            //如果没有免疫buff，则改变buff状态值
            for (var i = 0; i < changeEff.length; i++)
            {
                changeEff[i].buffEffVal = changeEffVal[i];

                //如果伤害吸收已失效，则删除之
                if (changeEff[i].buffEffVal == 0)
                {
                    changeEff[i].removePoint = timepoint;
                }
            }
            //            if(rtn<0){
            //                //防御已被减成负数
            //                rtn = 0;
            //            }
        }


        if (allxishou)
        {
            target.allxishou = true;
        }

        return { v: rtn, n: needsp };
    },

    /**
     * 检查是否有魔法相关buff
     * @param actor
     * @param target
     * @param bm
     * @param timepoint
     * @param damage
     * @return -1 魔法免疫 0无相关buff  >0 魔法免伤或魔防增长
     */
    magicBuffCounter: function(actor, target, bm, timepoint, damage) {
        if (target.actions.length == 0)
        {
            return 0;
        }

        if (actor == target)
        {
            //对自己发的技能不魔免
            return 0;
        }

        var rtn = 0;
        var needsp = true;
        var iswudi = false;
        var isimmunity = false;
        var allxishou = false;

        var changeEff = [];     //需要变更数值的buff,在确定没有无敌的情况下最终一起计算
        var changeEffVal = [];

        var hasBufflimit = target.hasBuffLimit();

        for (var i = 0; i < target.actions.length; i++)
        {
            var ac = target.actions[i];
            var sk = ac.skill;
            for (var j = 0; j < sk.effects.length; j++)
            {
                var ske = sk.effects[j];

                if (!ske.isactive)
                {
                    continue;
                }

                if (ske.buffStatus == SKILLEFFECT_DAMAGEIMMUNITY || ske.buffStatus == SKILLEFFECT_DISSAPEAR)
                {
                    isimmunity = true;
                    ske.immunityType = 3;
                    iswudi = true;
                    break;
                }

                if (ske.buffStatus == SKILLEFFECT_MAGICDAMAGEABSORB && ske.buffEffVal2 == 1 && ske.buffEffVal == 1)
                {
                    isimmunity = true;
                    ske.immunityType = 2;
                    break;
                }

                //没有伤害免疫的情况下计算其他buff
                if (!isimmunity && !hasBufflimit)
                {
                    //法防buff 或 法免伤buff
                    if (ske.buffStatus == SKILLEFFECT_MAGICDAMAGEABSORB)
                    {
                        var num;
                        if (ske.buffEffVal2 == 0)
                        {
                            num = ske.buffEffVal;
                            needsp = true;
                        } else
                        {
                            num = ske.buffEffVal * damage;
                            needsp = false;
                        }

                        var dm = sk.config.getValByKey("dam_times");
                        rtn += (num / (dm == 0 ? 1 : dm));

                        if (rtn > 0)
                        {
                            EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 5);
                            var bmg = BattleManager.shared();
                            if (bmg.replaydata)
                            {
                                bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 5]);
                            }
                        }
                    }

                    if (ske.buffStatus == SKILLEFFECT_DAMAGESHEILD)
                    {
                        EventDispatcher.shared().dispatchEvent(BattleEvent.onImmunityEvent, timepoint, target, 4);

                        var bmg = BattleManager.shared();
                        if (bmg.replaydata)
                        {
                            bmg.replaydata.pushAction(timepoint, BattleEvent.onImmunityEvent, [timepoint, target, 4]);
                        }

                        //如果是伤害吸收，则需要减掉盾的hp
                        if (damage < ske.buffEffVal)
                        {
                            //如果盾的血大于伤害，则返回全部吸收
                            rtn = damage;
                            changeEff.push(ske);
                            changeEffVal.push(ske.buffEffVal - damage);
                            allxishou = true;
                            break;
                        } else
                        {
                            //如果盾的血量无法支持全部吸收，则减掉当前盾的免伤
                            rtn += ske.buffEffVal;

                            //伤害仅剩下去掉免伤的部分
                            damage -= ske.buffEffVal;

                            changeEff.push(ske);
                            changeEffVal.push(0);
                        }

                    }
                }
            }
        }

        rtn = Math.ceil(rtn);

        if (isimmunity)
        {
            rtn = -1;
            if (iswudi)
            {
                rtn = -2;
            }
        } else
        {
            //如果没有免疫buff，则改变buff状态值
            for (var i = 0; i < changeEff.length; i++)
            {
                changeEff[i].buffEffVal = changeEffVal[i];
                //如果伤害吸收已失效，则删除之
                if (changeEff[i].buffEffVal == 0)
                {
                    changeEff[i].removePoint = timepoint;
                }
            }
            //            if(rtn<0){
            //                //防御已被减成负数
            //                rtn = 0;
            //            }
        }

        if (allxishou)
        {
            target.allxishou = true;
        }

        return { v: rtn, n: needsp };
    },

    /**
     * 判断暴击
     * @param actor
     * @param rate
     * @returns {boolean}
     */
    // [Ninja Rebirth] Tương khắc Chakra (ADR 0018; vòng 5 hệ ADR 0073; hệ Thể + đổi hệ ADR 0079): hero_type 1 Thổ, 2 Phong, 3 Hỏa,
    // 4 Thủy, 5 Lôi, 6 Thể. Vòng (nguyên tác Naruto): Hỏa khắc Phong, Phong khắc Lôi, Lôi khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa;
    // Thể, vĩ thú, boss Raid trung lập. Hệ đang dùng = hero.element (đổi sau thức tỉnh, server gửi trong heroView) || hero_type gốc.
    // actor khắc target: sát thương x1.15; target khắc actor: x0.90 (target giảm 10% sát thương nhận); bên bị khắc không bị trừ.
    ELEMENT_BEATS: { 3: 2, 2: 5, 5: 1, 1: 4, 4: 3 },
    ELEMENT_NEUTRAL_HEROES: { 17000: true, 17001: true },
    ELEMENT_DMG_UP: 1.15,
    ELEMENT_DMG_TAKEN: 0.90,
    elementOf: function(unit) {
        var cfg = unit && unit.hero && unit.hero.config;
        if (!cfg || cfg.type == Hero.TROOP_TAIL || this.ELEMENT_NEUTRAL_HEROES[cfg.id]) return 0;
        return unit.hero.element || cfg.hero_type || 0;
    },
    elementFactor: function(actor, target) {
        var a = this.elementOf(actor);
        var t = this.elementOf(target);
        if (!a || !t) return 1;
        if (this.ELEMENT_BEATS[a] == t) return this.ELEMENT_DMG_UP;
        if (this.ELEMENT_BEATS[t] == a) return this.ELEMENT_DMG_TAKEN;
        return 1;
    },

    canCrit: function(actor, rate, isPhyisc) {
        var rdn = actor.getRdn(100);
        if (isPhyisc)
        {
            rate += actor.hasPhysicCrit() * 100;
        } else
        {
            rate += actor.hasMagicCrit() * 100;
        }
        if (rdn < rate)
        {
            return true;
        }
        return false;
    },

    /**
     * 恢复buff带来的影响
     * @param target
     * @param ske
     * @param timepoint
     * @param skill
     */
    // [Ninja Rebirth] NR_REFRESH_BUFF (không cộng dồn): gỡ buff cũ còn hiệu lực của cùng chiêu, cùng ô hiệu ứng trên mục tiêu trước khi
    // cộng buff mới (ra lại = làm mới thời gian). Gọi ở nhánh công VL / công chakra / thủ VL / thủ chakra / tốc độ / phản đòn (2026-11-28, ADR 0086;
    // trước chỉ có nhánh công VL — Gai 1+, Hinata 1+).
    nrRefreshBuff: function(target, sk, cfg, ske, effindex, timepoint) {
        if (!NR_REFRESH_BUFF[cfg.id]) return;
        var nrta = target.actions || [];
        for (var nri = 0; nri < nrta.length; nri++)
        {
            var nrsk = nrta[nri].skill;
            if (!nrsk || nrsk === sk || !nrsk.config || nrsk.config.id != cfg.id) continue;
            var nroe = nrsk.effects[effindex - 1];
            if (nroe && nroe !== ske && nroe.isactive && nroe.doEffStarted)
            {
                this.resumeBuff(target, nroe, timepoint, nrsk);
                nroe.isactive = false;
                nroe.doEffStarted = false;
                nroe.removePoint = timepoint;
            }
        }
    },

    // [Ninja Rebirth] Cuồng loạn kết thúc ngay sau khi tung nộ (không chờ hết giờ)
    endStrongCharm: function(target, timepoint) {
        var acts = target.actions;
        for (var i = 0; i < acts.length; i++)
        {
            var sk = acts[i].skill;
            for (var j = 0; j < 3; j++)
            {
                var ske = sk.effects[j];
                if (ske.isactive && ske.buffStatus == SKILLEFFECT_STRONGCHARM)
                {
                    ske.isactive = false;
                    ske.doEffStarted = false;
                    delete ske.limited;
                    this.resumeBuff(target, ske, timepoint, sk);
                    return true;
                }
            }
        }
        return false;
    },

    resumeBuff: function(target, ske, timepoint, skill) {

        var bs = ske.buffStatus;
        //最大血量buff
        if (bs == SKILLEFFECT_MAXHP || bs == SKILLEFFECT_MAXHP_EX)
        {
            if (ske.buffEffVal2 == 0)
            {
                target.setMaxHp(target.getMaxHp() - ske.buffEffVal);
                target.setHp(Math.max(target.getHp() - ske.buffEffVal, 1));
            } else
            {
                target.setMaxHp(target.getMaxHp() / (1 + ske.buffEffVal));
                target.setHp(Math.max(target.getHp() / (1 + ske.buffEffVal), 1));
            }
        }

        //法攻
        else if (bs == SKILLEFFECT_MAGICDMGUP)
        {
            if (ske.buffEffVal2 == 0)
            {
                target.magicDmg -= ske.buffEffVal;
            } else
            {
                var toles = (1 + ske.buffEffVal);
                if (toles == 0)
                {
                    target.magicDmg = target.hero.magicDmg;
                } else
                {
                    target.magicDmg /= (1 + ske.buffEffVal);
                }
            }
        }

        //法防
        else if (bs == SKILLEFFECT_MAGICDEFUP)
        {
            if (ske.buffEffVal2 == 0)
            {
                target.magicDef -= ske.buffEffVal;
            } else
            {
                var toles = (1 + ske.buffEffVal);
                if (toles == 0)
                {
                    target.magicDef = target.hero.magicDef;
                } else
                {
                    target.magicDef /= (1 + ske.buffEffVal);
                }
            }
        }

        //物攻
        else if (bs == SKILLEFFECT_PHYSICDMGUP)
        {
            if (ske.buffEffVal2 == 0)
            {
                target.physicDmg -= ske.buffEffVal;
            } else
            {
                var toles = (1 + ske.buffEffVal);
                if (toles == 0)
                {
                    target.physicDmg = target.hero.physicDmg;
                } else
                {
                    target.physicDmg /= (1 + ske.buffEffVal);
                }
            }
        }

        //物防
        else if (bs == SKILLEFFECT_PHYSICDEFUP)
        {
            if (ske.buffEffVal2 == 0)
            {
                target.physicDef -= ske.buffEffVal;
            } else
            {
                var toles = (1 + ske.buffEffVal);
                if (toles == 0)
                {
                    target.physicDef = target.hero.physicDef;
                } else
                {
                    target.physicDef /= toles;
                }
            }
        }

        //攻击速度
        else if (bs == SKILLEFFECT_ATTACKSPEEDUP)
        {
            var oldspeed = target.attackSpeed;
            if (ske.buffEffVal2 == 0)
            {
                target.attackSpeed -= ske.buffEffVal;
            } else
            {
                target.attackSpeed = target.attackSpeed / (1 + ske.buffEffVal);
            }

            //攻击速度改变，需要重新计算冷却时间
            if (target.roundCoolDown > 0)
            {
                var rc = target.roundCoolDown;
                var newrc = Math.floor(rc * (oldspeed / target.attackSpeed));
                target.roundCoolDown = newrc;
            }
        }

        //不死
        else if (bs == SKILLEFFECT_UNDEAD)
        {
            //被动技能，无需处理
        }


        //恢复buff限制
        else if (bs == SKILLEFFECT_BUFFLIMIT)
        {
            var acts = target.actions;
            for (var i = 0; i < acts.length; i++)
            {
                var ssssk = acts[i].skill;
                for (var j = 1; j <= 3; j++)
                {
                    var theske = ssssk.effects[j - 1];
                    if (!theske.isactive && theske.limited)
                    {
                        theske.isactive = true;
                        delete theske.limited;
                        if (theske.maxhpresume && theske.maxhpresume > 0)
                        {
                            target.setMaxHp(target.getMaxHp() + theske.maxhpresume);
                            target.setHp(target.getHp() + theske.maxhpresume);
                        }
                        if (theske.pdmgresume && theske.pdmgresume > 0)
                        {
                            stat_add(target, "physicDmg", theske.pdmgresume);
                        }
                        if (theske.pdefresume && theske.pdefresume > 0)
                        {
                            stat_add(target, "physicDef", theske.pdefresume);
                        }
                        if (theske.mdmgresume && theske.mdmgresume > 0)
                        {
                            stat_add(target, "magicDmg", theske.mdmgresume);
                        }
                        if (theske.mdefresume && theske.mdefresume > 0)
                        {
                            stat_add(target, "magicDef", theske.mdefresume);
                        }
                        if (theske.atkspresume && theske.atkspresume > 0)
                        {
                            target.attackSpeed += theske.atkspresume;
                        }
                    }
                }
            }
        }

        //广播buff消失(如果时间不等则表示是buff非一次性效果)
        if (ske.startCountPoint < ske.removePoint)
        {
            var bmg = BattleManager.shared();
            //特殊处理，如果是20324的技能，则换成20325广播 — [Ninja Rebirth] + Hidan 4+ 30324 (2026-11-15)
            if (skill.config.id == 20324 || skill.config.id == 30324)
            {
                var skillclone = skill.clone();
                skillclone.config = Config.skill[20325];
                skillclone.id = 20325;
                EventDispatcher.shared().dispatchEvent(BattleEvent.onBuffEnd, timepoint, target, skillclone);

                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onBuffEnd, [timepoint, target, skillclone]);
                }

            } else
            {

                //检查target身上是否有另一个同id的技能buff，有则不广播失效事件
                var hassamebuff = target.hasSameBuff(skill);

                if (!hassamebuff)
                {
                    EventDispatcher.shared().dispatchEvent(BattleEvent.onBuffEnd, timepoint, target, skill);
                    if (bmg.replaydata)
                    {
                        bmg.replaydata.pushAction(timepoint, BattleEvent.onBuffEnd, [timepoint, target, skill]);
                    }
                } else
                {
                    if (bmg && bmg.openlog)
                    {
                        cc.log("buffID:" + skill.config.id + "buff已过期，但因有相同buff存在而不广播");
                    }
                }
            }

            //如果是魅惑类型的buff,则需要清空单位想法
            if (bs == SKILLEFFECT_CHARM || bs == SKILLEFFECT_STRONGCHARM)
            {
                target.removeIdea();
            }

            if (bmg && bmg.openlog)
            {
                cc.log("[" + timepoint + "] >>【" + target.hero.config.name + "(id:" + target.id + ")】受到的BUFF技能 == " + skill.config.name + " == 已过期（自然）");
            }
        }

    },

    /**
     * 移除消失的buff
     * @param unit
     */
    removeDissapearBuff: function(unit) {
        var acts = unit.actions;
        if (acts.length == 0)
        {
            return;
        }
        for (var i = 0; i < acts.length; i++)
        {
            var act = acts[i];
            var sk = act.skill;
            var isthisact = false;
            var ske = null;
            for (var j = 0; j < sk.effects.length; j++)
            {
                ske = sk.effects[j];
                if (ske.isactive && ske.buffStatus == SKILLEFFECT_DISSAPEAR)
                {
                    isthisact = true;
                    break;
                }
            }

            if (isthisact)
            {
                unit.actions.splice(i, 1);
                break;
            }
        }
    },


    undeadActive: function(actor, timepoint) {
        if (nrNoImm(actor, timepoint)) return;   // [Ninja Rebirth] R4: trúng Baryon Rasengan+ -> bất tử (cả bị động) không kích trong 8s
        var udske = actor.hasUnDead();
        if (udske != null)
        {
            if (udske.removePoint >= _timemax_)
            {
                //如果有不死buff,则将buff移除时间设置制不死buff结束时间，并在移除时杀死目标
                var topos = udske.buffEffVal2 + timepoint;
                udske.removePoint = topos;

                var bmg = BattleManager.shared();
                if (bmg && bmg.openlog)
                {
                    cc.log(actor.hero.config.name + "触发了不死，持续到" + topos);
                }

                //设置该buff的其他到期时间
                for (var i = 0; i < actor.actions.length; i++)
                {
                    var act = actor.actions[i];
                    var sk = act.skill;
                    var isudsk = false;
                    for (var j = 0; j < sk.effects.length; j++)
                    {
                        var ske = sk.effects[j];
                        if (ske.isactive && ske.buffStatus == SKILLEFFECT_UNDEAD)
                        {
                            isudsk = true;
                            break;
                        }
                    }

                    if (isudsk)
                    {
                        if (sk.effects[0].isactive)
                        {
                            sk.effects[0].removePoint = topos;
                        }
                        if (sk.effects[1].isactive)
                        {
                            sk.effects[1].removePoint = topos;
                        }
                        if (sk.effects[2].isactive)
                        {
                            sk.effects[2].removePoint = topos;
                        }
                    }
                }



                //20325 抛此buffid用于表现
                var playsk = new Skill(Config.skill[20325]);
                EventDispatcher.shared().dispatchEvent(BattleEvent.onBuffStart, timepoint, actor, playsk);

                var bmg = BattleManager.shared();
                if (bmg.replaydata)
                {
                    bmg.replaydata.pushAction(timepoint, BattleEvent.onBuffStart, [timepoint, actor, playsk]);
                }
            }
            actor.setHp(8);
            actor.alreadyDead = false;
        }
    }
});

var actionGeneraterInstance = null;

BattleActionGenerater.instance = function() {

    if (!actionGeneraterInstance)
    {
        actionGeneraterInstance = new BattleActionGenerater();
    }
    return actionGeneraterInstance;
}

BattleActionGenerater.destroyInstance = function() {

    delete actionGeneraterInstance;
    actionGeneraterInstance = null;
};


