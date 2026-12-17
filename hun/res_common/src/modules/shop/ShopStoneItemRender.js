// Ô gói nạp như bản gốc: tên + giá "5.99 USD" + mô tả. Số liệu lấy từ goods / goods_drop / daily_task (khớp server).
var ShopBillingDisplay = {
    dailyTask: {3101: 0, 3102: 19, 3103: 1, 3104: 21, 3105: 23},   // thẻ -> nhiệm vụ ngày nhận thưởng
    expireField: {3101: 'card_time', 3103: 'card_gold_time', 3104: 'card_week_time', 3105: 'card_week_bo_time'},
    vn: function() { return typeof languagePack === 'undefined' || languagePack === 'vn'; },
    // giá lưu theo cent; hiện số chẵn (2999 -> 30, kèm đồng xu $), không hiện phần lẻ
    price: function(good) { return Math.round(Number(good.price) / 100); },
    // "200 Kim cương, 3 Bí đỏ" / "600 kim cương, 600000 vàng, 10 Bí đỏ"
    dailyParts: function(id, lower) {
        var t = Config.daily_task[this.dailyTask[id]], out = [], vn = this.vn();
        if (!t) return out;
        for (var k = 1; k <= 3; k++) {
            var type = Number(t['award_type_' + k]), amount = Number(t['award_amount_' + k]);
            if (!type || amount <= 0) continue;
            var it = Config.item[t['award_id_' + k]];
            var label = type === 5 ? (lower ? NR_T('kim cương') : NR_T('Kim cương')) :
                type === 4 ? NR_T('vàng') : (it ? it.name : '#' + t['award_id_' + k]);
            out.push(amount + ' ' + label);
        }
        return out;
    },
    daysLeft: function(id) {
        var f = this.expireField[id];
        if (!f) return 0;
        var left = (Number(gamePlayer[f]) || 0) * 1000 - Cache.getServerTime();
        return left > 0 ? Math.ceil(left / 86400000) : 0;
    },
    describe: function(good, bought) {
        var id = Number(good.id), drop = Config.goodsDrop[id], vn = this.vn();
        if (!drop) return '';
        var parts = this.dailyParts(id), days = this.daysLeft(id);
        switch (id) {
            case 3101:
                if (days) return LANSTR.ShopStoneItemRender_shengyu + days + LANSTR.ShopStoneItemRender_day;
                return cc.formatStr(NR_T('Người chơi có Thẻ tháng nhận %s mỗi ngày'), parts.join(', '));
            case 3103:
                if (days) return LANSTR.ShopStoneItemRender_shengyu + days + LANSTR.ShopStoneItemRender_day;
                parts = this.dailyParts(id, true);
                return cc.formatStr(NR_T('Nhận %s mỗi ngày.'), parts.join(', '));
            case 3102:
                if (gamePlayer.is_card_forever == 1) return LANSTR.ShopStone_card_forever;
                return cc.formatStr(NR_T('Vĩnh viễn, nhận %s mỗi ngày.'), parts.join(', '));
            case 3104:
            case 3105:
                if (days) return cc.formatStr(NR_T('Thẻ tuần đã kích hoạt: còn %s ngày'), days);
                return cc.formatStr(NR_T('Nhận ngay %s Kim cương khi mua. Nhận %s mỗi ngày'), drop.first_buy_extra_stone, parts.join(' + '));
        }
        // gói KC: phần thưởng thêm chỉ lần đầu
        if (bought || !(Number(drop.first_buy_extra_stone) > 0)) return '';
        return cc.formatStr(NR_T('Phần thưởng thêm: %s kim cương (chỉ lần mua đầu)'), drop.first_buy_extra_stone);
    }
};

/**
 * Created by Administrator on 2014/6/19.
 */

var ShopStoneItemRender = ccui.Layout.extend({

    _good: null,
    txt_more: null,
    txt_intro: null,
    more_stone: 0,       // 赠送宝石数
    _daily_6yuan: 0,

    ctor: function(good, ids, daily_6yuan) {
        this._super();
        this.anchorX = this.anchorY = 0.5;
        this._good = good;
        this._daily_6yuan = daily_6yuan;
        var itemBg = NumUnit.initButtonUI(resPlist.pay_panel_up, resPlist.pay_panel_down, this.onBuy, this);
        this.setSize(cc.size(itemBg.width, itemBg.height));
        itemBg.setPosition(itemBg.width / 2, itemBg.height / 2);
        this.addChild(itemBg);
        var bought = false;
        for (var i = 0; ids && i < ids.length; i++) if (Number(ids[i]) === Number(good.id)) bought = true;
        var id = good.id;
        if (id == 3103) id = 3102;
        if (id >= 3008 && id < 3100) id = 3006;   // NR: gói KC lớn thêm (500 / 1000 / 1500 USD) dùng ảnh gói 100 USD
        NumUnit.initImage(60, itemBg.height / 2, '#pay_' + id + '.png', this);
        var title = NumUnit.initImage(120, 90, resPlist.pay_title_floor, this, 0, 0);
        NumUnit.initLabel(title.x + 10, title.y, this, 22, good.name, null, null, 230, 28, 0, 0);
        NumUnit.nrDollarText(this, itemBg.width - Cache.languageConfig.ShopStoneItemRender_priceDx, title.y,
            Cache.languageConfig.ShopStoneItemRender_priceSize, ShopBillingDisplay.price(good), gameColor.gold, 1);
        this.txt_intro = NumUnit.initLabel(title.x, 40, this, 18, ShopBillingDisplay.describe(good, bought), null, null, 330, 70, 0, 0.5);
    },

    // 用RMB买
    onBuy: function() {
        // if (this._good.id == ConfigGoods2.Month_gold && gamePlayer.vip_lv < 1)
        // {
        //     NumUnit.prompts(LANSTR.error_16010);
        //     return;
        // }
        if (this._good.id == ConfigGoods2.Month_platina && gamePlayer.vip_lv < 3)
        {
            NumUnit.prompts(LANSTR.error_16010);
            return;
        }
        if (this._good.id == ConfigGoods2.ForeverCard && gamePlayer.is_card_forever == 1)
        {
            NumUnit.prompts(LANSTR.error_16009);
            return;
        }
        // NR: mua bằng ví $ (giá làm tròn như số hiện trên ô gói)
        var cost = Math.max(1, Math.round(Number(this._good.price) / 100)), have = cost; // NR offline: nạp ảo, không cần ví $
        if (have < cost)
        {
            NumUnit.prompts(cc.formatStr(NR_T("Không đủ $: gói cần %s$, bạn đang có %s$"), cost, have));
            return;
        }

        EventDispatcher.shared().addListener(SVRCMD.CreateOrder, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.CreateOrder);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var orderId = data.data["orderId"]; // 定单号

            if (Cache.isUseSdk)
            {
                SdkManager.instance().startPay(orderId, this._good);
            }
        }, this);

        Loading.add();
        if (Cache.currentSdkName == "vietnam" || Cache.currentSdkName == "vietnamios")
        {
            Netty.shared().sendPackage(SVRCMD.CreateOrder, [ConfigGoods2.Special_Goods, Cache.sdk_channelId ? Cache.sdk_channelId : gameFrom]);
        } else
        {
            Netty.shared().sendPackage(SVRCMD.CreateOrder, [this._good.id, Cache.sdk_channelId ? Cache.sdk_channelId : gameFrom]);
        }
    },

    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    }
});
