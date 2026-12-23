/**
 * NR: màn khảm bí kíp (InlayView) — 2 nút cùng kiểu, cùng cỡ nút "Thay đổi Ninja", xếp ngay dưới nó (user 26/11/2026):
 *   - "Gỡ nhanh": gỡ hết bí kíp (6 ô) của ninja đang chọn về túi — server UnWearAllSecrets (ngọc giữ nguyên).
 *   - "Chuyển đổi": bảng đổi nguyên bộ bí kíp với một ninja khác: trên là 2 ninja + 6 ô bí kíp mỗi bên, giữa là mũi tên
 *     đổi chiều, rồi ô tìm ninja (NR_createSearchBox, lọc theo tên không dấu), dưới là danh sách ninja để chọn (ninja đang
 *     có bí kíp xếp trước, 8 ninja một hàng, không ghi số); bấm "Chuyển đổi" -> server SwapSecrets (mỗi cuốn giữ đúng ô cũ
 *     nên luôn hợp lệ).
 * Gói Secret server đẩy về trước câu trả lời nên lúc nhận trả lời túi / tướng đã cập nhật: chỉ cần vẽ lại ô.
 *
 * Thư mục src/nr_uionly: chỉ giao diện, không chép sang server (BE/tools/sync_client.py). Vá InlayView.prototype
 * (modules/school/InlayView.js giữ nguyên file); chữ 6 ngôn ngữ thêm vào NR_I18N ở đây.
 */
var NrSecretTools = {
    GOLD: cc.color(255, 214, 60),

    // số bí kíp đang khảm của ninja
    count: function(hero) {
        return hero ? Tactic.getTacticsByHeroId(hero.config.id).length : 0;
    },

    // 2 nút dưới nút "Thay đổi Ninja" (nút đó: button_small, giữa ảnh ninja, thấp hơn 80, scale 0.8 — InlayView.onSelectHero)
    addButtons: function(view) {
        if (view._nrSecretBtns || !view._img_head)
            return;
        view._nrSecretBtns = true;
        var x = view._img_head.x, y0 = view._img_head.y - 80, scale = 0.8;
        var mk = function(row, text, cb) {
            var b = new cc.MenuItemImage(UiRes.button_small_up, UiRes.button_small_down, cb, view);
            b.setScale(scale);
            b.setPosition(x, y0 - row * (b.height * scale + 14));
            var lbl = NumUnit.initLabelYellow(b.width / 2, b.height / 2, b, 26, text);
            if (NumUnit.nrFitWidth) NumUnit.nrFitWidth(lbl, b.width - 14);
            return b;
        };
        var menu = cc.Menu.create(
            mk(1, NR_T("Gỡ nhanh"), function() { NrSecretTools.quickRemove(view); }),
            mk(2, NR_T("Chuyển đổi"), function() { NrSecretTools.openSwap(view); }));
        menu.setPosition(0, 0);
        view.addChild(menu);
        NrSecretTools.addArrow(view, UiRes.button_arrow_left, -1);
        NrSecretTools.addArrow(view, UiRes.button_arrow_right, 1);
    },

    // hình mũi tên nhỏ cho vừa chỗ (cách tâm ảnh 67), vùng bấm là nút trong suốt 66 x 96 sát mép ảnh ninja
    addArrow: function(view, img, dir) {
        var x = view._img_head.x, y = view._img_head.y;
        var arrow = NumUnit.initImage(x + dir * 67, y, img, view, 1);
        arrow.setScale(0.5);
        var btn = NumUnit.initButtonUI(img, img, function() {
            arrow.stopAllActions();
            arrow.setScale(0.4);
            arrow.runAction(cc.scaleTo(0.12, 0.5));
            NrSecretTools.stepHero(view, dir);
        }, view);
        btn.setScaleX(0.66);
        btn.setScaleY(1.2);
        btn.setOpacity(0);
        btn.setPosition(x + dir * 77, y);
        view.addChild(btn, 1);
    },

    // chuyển sang ninja trước (-1) / sau (1); tìm lại vị trí theo mã vì danh sách có thể đã xếp lại
    stepHero: function(view, dir) {
        var list = gamePlayer.getHeros, cur = view._curSelectedHero, at = -1;
        if (!cur || list.length < 2)
            return;
        for (var i = 0; i < list.length; i++) {
            if (list[i].config.id == cur.config.id) {
                at = i;
                break;
            }
        }
        if (at < 0)
            at = dir > 0 ? -1 : 0;
        view._curSelectedTactic = null;
        view.onSelectHero(null, list[(at + dir + list.length) % list.length]);
    },

    // "Gỡ nhanh": gỡ hết bí kíp ninja đang chọn
    quickRemove: function(view) {
        var h = view._curSelectedHero;
        if (!h)
            return;
        if (!NrSecretTools.count(h)) {
            NumUnit.prompts(NR_T("Ninja này chưa khảm bí kíp nào"));
            return;
        }
        EventDispatcher.shared().removeListenerByDelgate(view, "UnWearAllSecrets");
        EventDispatcher.shared().addListener("UnWearAllSecrets", function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(view, "UnWearAllSecrets");
            Loading.remove();
            if (pkgReader.getPkgError(data))
                return;
            view._curSelectedTactic = null;
            NumUnit.prompts(cc.formatStr(NR_T("Đã gỡ %s bí kíp"), (data.data && data.data.count) || 0));
            view.updateEquipTactics(h.config.id);
            EventDispatcher.shared().dispatchEvent(EventConst.TacticRefresh);
        }, view);
        Loading.add();
        Netty.shared().sendPackage("UnWearAllSecrets", [h.config.id]);
    },

    openSwap: function(view) {
        if (!view._curSelectedHero)
            return;
        if (gamePlayer.getHeros.length < 2) {
            NumUnit.prompts(NR_T("Hãy chọn ninja khác để đổi bí kíp"));
            return;
        }
        cc.director.getRunningScene().addChild(new NrSecretSwapView(view), 100);
    }
};

// Bảng "Chuyển đổi bí kíp"
var NrSecretSwapView = BaseLayer.extend({
    _view: null,
    _bg: null,
    _target: null,
    _left: null,
    _right: null,
    _sv: null,
    _query: "",
    _grid: null,
    _cells: null,
    _sel: null,
    _selCell: null,
    _swapBtn: null,
    W: 760,
    H: 560,
    // bố cục dọc (toạ độ trong bảng, đáy = 0): giãn đều để ô tìm không chạm hàng bí kíp / lưới ninja (user 26/11/2026)
    Y_HEAD: 462,      // ảnh 2 ninja (scale HEAD_SCALE, cao ~75)
    HEAD_SCALE: 0.66,
    Y_NAME: 404,      // tên ninja
    Y_SLOT: 360,      // 6 ô bí kíp (cao ~42)
    Y_SEARCH: 306,    // ô tìm ninja (cao SEARCH_H)
    SEARCH_H: 40,
    GRID_TOP: 278,    // lưới ninja: từ GRID_BOTTOM tới GRID_TOP (vừa 2 hàng 92)
    GRID_BOTTOM: 86,
    // Móc cho bảng dùng chung giao diện (28/11/2026: "Chuyển đổi nhẫn cụ" — NrNinjaToolSwap.js extend bảng này, đổi 4 móc
    // dưới + doSwap): tiêu đề, ninja đang mở, số món đang mang, 6 ô hiện trên thẻ ninja.
    TITLE: "Chuyển đổi bí kíp",
    myHero: function() {
        return this._view._curSelectedHero;
    },
    countOf: function(hero) {
        return NrSecretTools.count(hero);
    },
    // 6 ô theo thứ tự 1..6: {icon, quality} hoặc trống (ô trống: khung mờ)
    slotsOf: function(hero) {
        var tactics = hero ? Tactic.getTacticsByHeroId(hero.config.id) : [], at = [], out = [];
        for (var j in tactics)
            at[tactics[j].equipPos] = tactics[j];
        for (var pos = 1; pos <= 6; pos++) {
            var t = at[pos];
            if (t && t.equipData)
                out[pos] = { icon: "#equip_" + t.equipData.id + ".jpg", quality: t.equipData.quality };
        }
        return out;
    },

    ctor: function(view) {
        this._super();
        this.bgTouch = true;
        this._view = view;
        var sprite = NumUnit.initScale9Sprite(0, 0, this.W, this.H, null, 2);
        var bg = this._bg = NumUnit.initPopupBg(WINSIZE.width / 2, WINSIZE.height / 2, sprite, this);
        NumUnit.initBtnClose(bg.x + bg.width / 2 - 10, bg.y + bg.height / 2 - 10, this, this.onClose, 5);
        NumUnit.initLabel(bg.width / 2, bg.height - 36, bg, 28, NR_T(this.TITLE), NrSecretTools.GOLD);

        // 2 ninja + 6 ô mỗi bên, mũi tên đổi chiều ở giữa
        this._left = new cc.Node();
        this._right = new cc.Node();
        bg.addChild(this._left, 2);
        bg.addChild(this._right, 2);
        this.drawCard(this._left, this.myHero(), 190);
        this.drawCard(this._right, null, bg.width - 190);
        this.drawArrows(bg.width / 2, this.Y_HEAD - 12);

        // ô tìm ninja (thay dòng chú thích cũ — user 26/11/2026): gõ tới đâu lọc danh sách bên dưới tới đó
        var self = this;
        var search = NR_createSearchBox(420, this.SEARCH_H, function(text) {
            self._query = text;
            self.layoutGrid();
        });
        search.setPosition(bg.width / 2, this.Y_SEARCH);
        bg.addChild(search, 3);
        this.initGrid();

        var btn = new cc.MenuItemImage(UiRes.button_small_up, UiRes.button_small_down, this.doSwap, this);
        btn.setPosition(bg.width / 2, 46);
        var lbl = NumUnit.initLabelYellow(btn.width / 2, btn.height / 2, btn, 26, NR_T("Chuyển đổi"));
        if (NumUnit.nrFitWidth) NumUnit.nrFitWidth(lbl, btn.width - 14);
        var menu = cc.Menu.create(btn);
        menu.setPosition(0, 0);
        bg.addChild(menu, 3);
        this._swapBtn = btn;
        this.setSwapEnabled(false);
    },

    setSwapEnabled: function(on) {
        this._swapBtn.setEnabled(on);
        this._swapBtn.setOpacity(on ? 255 : 110);
    },

    // ảnh + tên ninja, dưới là 6 ô bí kíp theo thứ tự ô 1..6 (ô trống: khung mờ). hero null: ô "?" chờ chọn
    drawCard: function(holder, hero, cx) {
        holder.removeAllChildren(true);
        var headY = this.Y_HEAD, hs = this.HEAD_SCALE;
        if (hero) {
            var head = NumUnit.initImage(cx, headY, "#head_" + Hero.getHeroAwakenIconId(hero) + ".jpg", holder);
            head.setScale(hs);
            var q = NumUnit.initImage(cx, headY, "#head_quality_" + hero.quality.quality + ".png", holder, 1);
            q.setScale(hs);
            var name = NumUnit.initLabel(cx, this.Y_NAME, holder, 22, hero.config.name, NrSecretTools.GOLD);
            if (NumUnit.nrFitWidth) NumUnit.nrFitWidth(name, 300);
        } else {
            var q0 = NumUnit.initImage(cx, headY, "#head_quality_1.png", holder);
            q0.setScale(hs);
            q0.setOpacity(110);
            NumUnit.initLabel(cx, headY, holder, 44, "?", cc.color(200, 200, 200));
            NumUnit.initLabel(cx, this.Y_NAME, holder, 22, NR_T("Chọn ninja bên dưới"), cc.color(200, 200, 200));
        }
        var slots = this.slotsOf(hero);
        for (var pos = 1; pos <= 6; pos++) {
            var x = cx + (pos - 3.5) * 52, s = slots[pos];
            if (s) {
                var ic = NumUnit.initImage(x, this.Y_SLOT, s.icon, holder);
                ic.setScale(0.42);
                var fr = NumUnit.initImage(x, this.Y_SLOT, "#item_frame_" + s.quality + ".png", holder, 1);
                fr.setScale(0.42);
            } else {
                var em = NumUnit.initImage(x, this.Y_SLOT, "#item_frame_1.png", holder);
                em.setScale(0.42);
                em.setOpacity(80);
            }
        }
    },

    // mũi tên đổi chiều: cặp mũi tên vàng hoa văn của game (ui.plist button_arrow_right / left) chồng lên nhau, đứng yên
    // (user 26/11/2026: mũi tên tự vẽ xấu; không đung đưa)
    drawArrows: function(x, y) {
        var mk = function(name, dy) {
            if (!cc.spriteFrameCache.getSpriteFrame(name))
                return;
            var a = NumUnit.initImage(x, y + dy, "#" + name, this._bg, 2);
            a.setScale(0.5);   // đứng yên (user 26/11/2026: "đừng cho nhúc nhích qua lại")
        }.bind(this);
        mk("button_arrow_right.png", 21);
        mk("button_arrow_left.png", -21);
    },

    // danh sách ninja để chọn (trừ ninja đang mở): ninja có bí kíp trước, rồi bậc cao trước. Dựng MỘT lần lúc mở bảng; ô tìm chỉ
    // ẩn / xếp lại các ô có sẵn (layoutGrid) — trước đây mỗi phím gõ xoá và tạo lại cả trăm nút + khung (user 26/11/2026 "tối ưu,
    // còn lag")
    initGrid: function() {
        var self = this, bg = this._bg, me = this.myHero();
        var list = [];
        for (var i in gamePlayer.getHeros) {
            var h = gamePlayer.getHeros[i];
            if (!me || h.config.id != me.config.id)
                list.push(h);
        }
        var cnt = {};   // số bí kíp mỗi ninja: đếm một lần (hàm sắp xếp gọi nhiều lần)
        list.forEach(function(h) { cnt[h.config.id] = self.countOf(h); });
        list.sort(function(a, b) {
            return (cnt[b.config.id] - cnt[a.config.id]) || (b.quality.quality - a.quality.quality) || ((b.level || 0) - (a.level || 0));
        });
        this._grid = { cols: 8, cellH: 92, W: this.W - 40, H: this.GRID_TOP - this.GRID_BOTTOM }; // 8 cột ("thưa thớt quá")
        var sv = ccui.ScrollView.create();
        sv.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sv.setSize(cc.size(this._grid.W, this._grid.H));
        sv.setPosition(bg.x - bg.width / 2 + 20, bg.y - bg.height / 2 + this.GRID_BOTTOM);
        this.addChild(sv, 2);
        this._sv = sv;
        this._cells = list.map(function(h) {
            var icon = "#head_" + Hero.getHeroAwakenIconId(h) + ".jpg", cell = { hero: h };
            cell.btn = NumUnit.initButtonUI(icon, icon, function() { self.select(h, cell); }, self);
            cell.btn.setScale(0.62);
            sv.addChild(cell.btn);
            cell.q = NumUnit.initImage(0, 0, "#head_quality_" + h.quality.quality + ".png", sv, 1);
            cell.q.setScale(0.62);
            return cell;
        });
        this.layoutGrid();
    },

    // xếp các ô khớp ô tìm theo lưới, ẩn ô không khớp (không tạo / xoá hình)
    layoutGrid: function() {
        var g = this._grid, q = this._query, shown = [];
        for (var i = 0; i < this._cells.length; i++) {
            var c = this._cells[i], ok = NR_heroMatch(c.hero, q);
            c.btn.setVisible(ok);
            c.q.setVisible(ok);
            if (ok) shown.push(c);
        }
        var innerH = Math.max(g.H, Math.ceil(shown.length / g.cols) * g.cellH);
        this._sv.setInnerContainerSize(cc.size(g.W, innerH));
        for (var k = 0; k < shown.length; k++) {
            var x = g.W / g.cols * (k % g.cols + 0.5), y = innerH - g.cellH * (Math.floor(k / g.cols) + 0.5);
            shown[k].btn.setPosition(x, y);
            shown[k].q.setPosition(x, y);
        }
        if (this._sv.jumpToTop) this._sv.jumpToTop();
        this.placeMark();
    },

    // ninja đang chọn trong danh sách: khung vàng phát sáng của game (school.plist school_tactic_selected — chính khung ô bí
    // kíp đang chọn ở màn khảm, 130 quanh ô 114) sáng đứng yên + dấu tích vàng ở góc (user 26/11/2026: viền vuông xấu, không nhấp nháy).
    // Dấu chọn tạo một lần, đi theo ô đang chọn khi lọc / xếp lại; ô bị ẩn thì dấu ẩn theo.
    placeMark: function() {
        var cell = this._selCell;
        if (!cell) {
            if (this._sel) this._sel.setVisible(false);
            return;
        }
        if (!this._sel) {
            var node = new cc.Node();
            this._sv.addChild(node, 3);
            var has = function(n) { return !!cc.spriteFrameCache.getSpriteFrame(n); };   // atlas đủ 6 ngôn ngữ; thiếu thì bỏ qua
            if (has("school_tactic_selected.png")) {
                var glow = NumUnit.initImage(0, 0, "#school_tactic_selected.png", node);
                glow.setScale(0.62);   // sáng đứng yên (user 26/11/2026: "đừng cho nhấp nháy")
            }
            if (has("icon_tf_choosed.png")) {
                var tick = NumUnit.initImage(24, -24, "#icon_tf_choosed.png", node, 1);
                tick.setScale(0.5);
            }
            this._sel = node;
        }
        this._sel.setPosition(cell.btn.x, cell.btn.y);
        this._sel.setVisible(cell.btn.isVisible());
    },

    select: function(hero, cell) {
        this._target = hero;
        this._selCell = cell;
        this.drawCard(this._right, hero, this._bg.width - 190);
        this.placeMark();
        this.setSwapEnabled(true);
    },

    doSwap: function() {
        var a = this._view._curSelectedHero, b = this._target, self = this;
        if (!a || !b)
            return;
        if (!NrSecretTools.count(a) && !NrSecretTools.count(b)) {
            NumUnit.prompts(NR_T("Cả hai ninja đều chưa khảm bí kíp"));
            return;
        }
        EventDispatcher.shared().removeListenerByDelgate(this, "SwapSecrets");
        EventDispatcher.shared().addListener("SwapSecrets", function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(self, "SwapSecrets");
            Loading.remove();
            if (pkgReader.getPkgError(data))
                return;
            NumUnit.prompts(NR_T("Đã đổi bí kíp"));
            var v = self._view;
            if (v && v.getParent()) {
                v._curSelectedTactic = null;
                v.updateEquipTactics(a.config.id);
            }
            EventDispatcher.shared().dispatchEvent(EventConst.TacticRefresh);
            self.onClose();
        }, this);
        Loading.add();
        Netty.shared().sendPackage("SwapSecrets", [a.config.id, b.config.id]);
    },

    onExit: function() {
        if (this._bg)
            cc.eventManager.removeListeners(this._bg);
        this._super();
    }
});

(function() {
    if (typeof NR_I18N !== "undefined") {   // [en, zh, tw, th, in]
        if (!NR_I18N["Gỡ nhanh"]) NR_I18N["Gỡ nhanh"] = ["Unequip all", "一键卸下", "一鍵卸下", "ถอดทั้งหมด", "Lepas semua"];
        NR_I18N["Chuyển đổi"] = ["Swap", "交换", "交換", "สลับ", "Tukar"];
        NR_I18N["Chuyển đổi bí kíp"] = ["Swap Scrolls", "交换秘籍", "交換秘籍", "สลับคัมภีร์", "Tukar Gulungan"];
        NR_I18N["Chọn ninja bên dưới"] = ["Pick a ninja below", "请在下方选择忍者", "請在下方選擇忍者", "เลือกนินจาด้านล่าง", "Pilih ninja di bawah"];
        NR_I18N["Ninja này chưa khảm bí kíp nào"] = ["This ninja has no scrolls equipped", "该忍者未镶嵌秘籍", "該忍者未鑲嵌秘籍",
            "นินจานี้ยังไม่ได้ใส่คัมภีร์", "Ninja ini belum memasang gulungan"];
        NR_I18N["Đã gỡ %s bí kíp"] = ["Removed %s scrolls", "已卸下%s本秘籍", "已卸下%s本秘籍", "ถอดคัมภีร์แล้ว %s เล่ม", "%s gulungan dilepas"];
        NR_I18N["Cả hai ninja đều chưa khảm bí kíp"] = ["Neither ninja has scrolls equipped", "两个忍者都未镶嵌秘籍", "兩個忍者都未鑲嵌秘籍",
            "นินจาทั้งสองยังไม่ได้ใส่คัมภีร์", "Kedua ninja belum memasang gulungan"];
        NR_I18N["Hãy chọn ninja khác để đổi bí kíp"] = ["Choose another ninja to swap scrolls with", "请选择其他忍者交换秘籍",
            "請選擇其他忍者交換秘籍", "เลือกนินจาตัวอื่นเพื่อสลับคัมภีร์", "Pilih ninja lain untuk tukar gulungan"];
        NR_I18N["Đã đổi bí kíp"] = ["Scrolls swapped", "秘籍已交换", "秘籍已交換", "สลับคัมภีร์แล้ว", "Gulungan ditukar"];
    }
    if (typeof InlayView === "undefined")
        return;
    var baseSelect = InlayView.prototype.onSelectHero;
    InlayView.prototype.onSelectHero = function() {
        var r = baseSelect.apply(this, arguments);
        NrSecretTools.addButtons(this);   // lần đầu (tạo nút "Thay đổi Ninja") thì thêm 2 nút ngay dưới
        return r;
    };
})();
