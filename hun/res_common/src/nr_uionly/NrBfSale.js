/**
 * NR: Giảm giá Black Friday ở màn Nạp (user 26/11/2026). Server (BE game/bfsale.go) bật bằng sự kiện 9006 ở web Admin > Sự kiện;
 * đang giảm thì ServerInfo.playerInfo có NR_BF_SALE = % giảm (30) và báo số lần mua gói KC theo đợt (x2 lần đầu hiện lại).
 *  - Chỉ gói THẺ (thẻ tháng / tháng vàng / trọn đời / tuần vàng / tuần bạch kim — goods_drop type 11/12/14/16/17) giảm; gói KC
 *    giữ giá (user 26/11/2026). Ô thẻ: giá cũ gạch ngang (xám, nhỏ) + giá mới (vàng) — vd. 6$ gạch, 4$. Giá mới làm tròn XUỐNG,
 *    ít nhất 1$, khớp server (PackPrice).
 *  - Nút mua: kiểm ví theo giá đã giảm (server trừ đúng giá này).
 * Thư mục src/nr_uionly: chỉ giao diện, không chép sang server (BE/tools/sync_client.py).
 */
var NrBfSale = {
    pct: 0,
    CARD_TYPES: { 11: true, 12: true, 14: true, 16: true, 17: true },

    card: function(good) {
        var d = good && typeof Config !== "undefined" && Config.goodsDrop && Config.goodsDrop[Number(good.id)];
        return !!(d && NrBfSale.CARD_TYPES[Number(d.type)]);
    },

    // giá $ của gói như ô gói hiện (làm tròn), và giá sau giảm
    base: function(good) { return Math.max(1, Math.round(Number(good.price) / 100)); },
    price: function(good) {
        var b = NrBfSale.base(good);
        return NrBfSale.pct > 0 && NrBfSale.card(good) ? Math.max(1, Math.floor(b * (100 - NrBfSale.pct) / 100)) : b;
    },

    // đọc NR_BF_SALE từ ServerInfo (màn Nạp hỏi ServerInfo mỗi lần mở / sau khi mua)
    read: function(data) {
        var info = data && data.data && data.data.playerInfo;
        NrBfSale.pct = (info && Number(info.NR_BF_SALE)) || 0;
    }
};

(function() {
    if (typeof ShopStone !== "undefined") {
        var baseUpdate = ShopStone.prototype.updateSeverInfo;
        ShopStone.prototype.updateSeverInfo = function() {
            // nghe ServerInfo TRƯỚC màn Nạp (EventDispatcher gọi theo thứ tự đăng ký) để ô gói dựng ra đã biết giá giảm
            EventDispatcher.shared().addListener(SVRCMD.ServerInfo, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(NrBfSale, SVRCMD.ServerInfo);
                if (!pkgReader.getPkgError(data))
                    NrBfSale.read(data);
            }, NrBfSale);
            return baseUpdate.apply(this, arguments);
        };
    }

    if (typeof ShopStoneItemRender === "undefined")
        return;

    var baseCtor = ShopStoneItemRender.prototype.ctor;
    ShopStoneItemRender.prototype.ctor = function(good) {
        var sale = NrBfSale.pct > 0 && good && NrBfSale.price(good) < NrBfSale.base(good);
        if (!sale)
            return baseCtor.apply(this, arguments);
        // thay chỗ vẽ giá (NumUnit.nrDollarText trong ctor gốc): giá mới vàng ở đúng chỗ cũ, giá cũ gạch ngang bên trái
        var orig = NumUnit.nrDollarText;
        NumUnit.nrDollarText = function(parent, x, y, fontSize, text, color, anchorX, black) {
            NumUnit.nrDollarText = orig;
            var now = orig.call(NumUnit, parent, x, y, fontSize, NrBfSale.price(good), color, anchorX, black);
            var oldSize = Math.round(fontSize * 0.75);
            var was = orig.call(NumUnit, parent, x - now.getContentSize().width - 10, y + 1, oldSize, NrBfSale.base(good),
                cc.color(185, 185, 185), anchorX, black);
            var sz = was.getContentSize();
            var line = new cc.LayerColor(cc.color(235, 50, 50, 255), sz.width + 6, 2);
            line.setPosition(-3, sz.height / 2 - 1);
            was.addChild(line, 5);
            return now;
        };
        try {
            return baseCtor.apply(this, arguments);
        } finally {
            NumUnit.nrDollarText = orig;
        }
    };

    // nút mua: như bản gốc (ShopStoneItemRender.onBuy), chỉ khác giá kiểm ví = giá đã giảm
    ShopStoneItemRender.prototype.onBuy = function() {
        if (this._good.id == ConfigGoods2.Month_platina && gamePlayer.vip_lv < 3) {
            NumUnit.prompts(LANSTR.error_16010);
            return;
        }
        if (this._good.id == ConfigGoods2.ForeverCard && gamePlayer.is_card_forever == 1) {
            NumUnit.prompts(LANSTR.error_16009);
            return;
        }
        var cost = NrBfSale.price(this._good), have = cost; // NR offline: nạp ảo, không cần ví $
        if (have < cost) {
            NumUnit.prompts(cc.formatStr(NR_T("Không đủ $: gói cần %s$, bạn đang có %s$"), cost, have));
            return;
        }
        EventDispatcher.shared().addListener(SVRCMD.CreateOrder, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.CreateOrder);
            Loading.remove();
            if (pkgReader.getPkgError(data))
                return;
            var orderId = data.data["orderId"];
            if (Cache.isUseSdk)
                SdkManager.instance().startPay(orderId, this._good);
        }, this);
        Loading.add();
        if (Cache.currentSdkName == "vietnam" || Cache.currentSdkName == "vietnamios")
            Netty.shared().sendPackage(SVRCMD.CreateOrder, [ConfigGoods2.Special_Goods, Cache.sdk_channelId ? Cache.sdk_channelId : gameFrom]);
        else
            Netty.shared().sendPackage(SVRCMD.CreateOrder, [this._good.id, Cache.sdk_channelId ? Cache.sdk_channelId : gameFrom]);
    };
})();
