var NR_T = (typeof NR_T != "undefined") ? NR_T : function(s) { return (typeof LANSTR != "undefined" && LANSTR && LANSTR.NR_TR && LANSTR.NR_TR[s]) || s; };   // [Ninja Rebirth] dịch chữ viết cứng (en.json NR_TR)
/**
 * Created by Administrator on 2014/9/10.
 *
 * "输出伤害"界面
 *
 * Bản của Hồi Ức Ninja 1.1.0.143: 3 tab Sát thương (gây ra) / Máu hồi (tính cho người ra chiêu hồi) / Chịu đòn (máu thực mất).
 * Số đếm nằm ở BattleUnit.healTotal / takenTotal; video đọc từ replaydata.data.nrs (patch_replaydata, patch_replayscene).
 * Video lưu trước bản có 3 tab không có hai số này -> hiện "—".
 */
ccui.Layout.extend = cc.Class.extend;

/** Một hàng: đầu tướng + số + thanh. side 0 = đội công (đầu bên trái), 1 = đội thủ (đầu bên phải). mine: đội mình (thanh xanh), còn lại thanh đỏ. */
var NRFightDataItem = ccui.Layout.extend({

    _num : null,
    _cur : 0,
    _max : 0,
    _txt : null,
    _bar : null,
    _star : null,

    ctor : function(unit, side, mine) {
        this._super();
        var headX = side ? 220 : 0, midX = side ? 85 : 135;

        var headImg = NumUnit.initImageTwo(headX, 0, "#head_" + Hero.getHeroAwakenIconId(unit.hero) + ".jpg", "#head_quality_" + unit.hero.quality.quality + ".png", this);
        headImg.setScale(0.6);
        var icon_lv = NumUnit.initImage(headX - headImg.width/2 + 30, -headImg.height/2 + 30, UiRes.team_level, this, 1);
        NumUnit.initLabel(icon_lv.width/2, icon_lv.height/2, icon_lv, 26, unit.hero.level);
        icon_lv.setScale(0.5);

        this._txt = NumUnit.initLabel(midX, 12, this, 26, "0");
        this._star = NumUnit.initImage(midX, 12, UiRes.icon_star_light, this, 1);
        this._star.setScale(26 / this._star.height);
        this._star.setVisible(false);

        var bottom = NumUnit.initImage(midX, -18, FightEndRes.shuju_panel, this);
        this._bar = cc.ProgressTimer.create(cc.Sprite.create(mine ? FightEndRes.shuju_bar_green : FightEndRes.shuju_bar_red));
        this._bar.setType(cc.ProgressTimer.TYPE_BAR);
        this._bar.x = bottom.x;
        this._bar.y = bottom.y;
        this._bar.midPoint = cc.p(side ? 1 : 0, 0.5);
        this._bar.barChangeRate = cc.p(1, 0);
        this._bar.setPercentage(0);
        this.addNode(this._bar);
    },

    /** num = null: không có dữ liệu; max = số cao nhất hai bên của tab; best = đây là tướng cao nhất. */
    show : function(num, max, best) {
        this.unschedule(this.onCountdown);
        this._num = num;
        this._max = max;
        this._cur = 0;
        this._txt.setColor(best ? gameColor.gold : cc.color.WHITE);
        this._star.setVisible(best);
        this.draw();
        if (num > 0) this.schedule(this.onCountdown, 0.02);
    },

    draw : function() {
        this._txt.setString(this._num === null ? "—" : String(Math.floor(this._cur)));
        this._star.x = this._txt.x - this._txt.getContentSize().width/2 - 18;
        this._bar.setPercentage(this._max > 0 ? this._cur / this._max * 100 : 0);
    },

    onCountdown : function() {
        this._cur = Math.min(this._num, this._cur + Math.max(1, this._num * 0.04));
        this.draw();
        if (this._cur >= this._num) this.unschedule(this.onCountdown);
    },

    onExit : function() {
        this.unschedule(this.onCountdown);
        this._super();
    }
});

var FightEndDataView = BaseLayer.extend({

    bm : null,
    _items : null,
    _tabs : null,
    _totals : null,

    ctor : function(bm) {
        this._super();
        this.bm = bm;

        this.init_bg();
    },

    init_bg : function() {
        var bg = NumUnit.initScale9Sprite(WINSIZE.width/2, WINSIZE.height/2, 620, 590, this, 2);
        NumUnit.initBtnClose(bg.x + bg.width/2 - 20, bg.y + bg.height/2 - 20, this, this.onClose);

        var names = [["dmgTotal", NR_T("Sát thương")], ["healTotal", NR_T("Máu hồi")], ["takenTotal", NR_T("Chịu đòn")]];
        var _this = this, btns = [];
        this._tabs = [];
        names.forEach(function(n, i) {
            var btn = new cc.MenuItemImage(UiRes.button_middle_up, UiRes.button_middle_down, function() { _this.showTab(i); }, _this);
            btn.setPosition(bg.x - 15 + (i - 1) * 180, bg.y + 250);
            var txt = NumUnit.initLabelYellow(btn.width/2, btn.height/2, btn, 26, n[1]);
            btns.push(btn);
            _this._tabs.push({ key : n[0], btn : btn, txt : txt });
        });
        var menu = cc.Menu.create(btns);
        menu.setPosition(0, 0);
        this.addChild(menu, 1);

        var groups = [this.bm.attackGroupBackup || [], this.bm.defenceGroupBackup || []];
        // Cột trái luôn là đội công. Xem lại trận địch đánh mình (isAttackAvatar = false) thì đội mình ở cột phải.
        var mine = this.bm.isAttackAvatar === false ? 1 : 0;
        this._items = [[], []];
        this._totals = [];
        for (var s = 0; s < 2; s++)
        {
            var cx = bg.x + (s ? 115 : -115);   // giữa cột số
            NumUnit.initLabel(cx, bg.y + 200, this, 24, (s == mine ? LANSTR.FightEndDataView_wofang : LANSTR.FightEndDataView_difang).replace(/\[\/?[^\]]*\]/g, ""), cc.color.YELLOW);
            this._totals.push(NumUnit.initLabel(cx, bg.y + 172, this, 22, "", cc.color.WHITE));
            for (var i = 0; i < groups[s].length; i++)
            {
                var item = new NRFightDataItem(groups[s][i], s, s == mine);
                item.x = s ? bg.x + 30 : bg.x - bg.width/2 + 60;
                item.y = bg.y + 112 - i * 84;
                this.addChild(item);
                this._items[s].push({ unit : groups[s][i], view : item });
            }
        }
        this.showTab(0);
    },

    showTab : function(index) {
        var key = this._tabs[index].key, max = 0, i, s;
        var val = function(u) { var v = u[key]; return (v === null || v === undefined || isNaN(v)) ? null : Math.max(0, Math.floor(v)); };
        for (i = 0; i < this._tabs.length; i++)
        {
            var on = i == index;
            this._tabs[i].btn.setColor(on ? cc.color.WHITE : cc.color(120, 120, 120));
            this._tabs[i].txt.setColor(on ? gameColor.gold : cc.color(190, 190, 190));
        }
        for (s = 0; s < 2; s++) for (i = 0; i < this._items[s].length; i++) max = Math.max(max, val(this._items[s][i].unit) || 0);
        for (s = 0; s < 2; s++)
        {
            var total = 0, has = false;
            for (i = 0; i < this._items[s].length; i++)
            {
                var v = val(this._items[s][i].unit);
                if (v !== null) { has = true; total += v; }
                this._items[s][i].view.show(v, max, max > 0 && v === max);
            }
            this._totals[s].setString(NR_T("Tổng: ") + (has ? total : "—"));
        }
    }

});
