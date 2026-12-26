/**
 * Created by Administrator on 2014/5/20.
 */

var NumUnit = {};

/**
 * 文本
 * @param width     width == 0 无限长
 * @param height    height 超过此高度，缩小字体，最小为 2
 * @returns {LabelTTF}
 */
NumUnit.initLabel = function(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY) {

    fontColor = fontColor || cc.color.WHITE;
    fontName = fontName || font.font_name;//Arial  FZZhunYuan-M02S  Founder
    width = width || 0;
    height = height || 0;

    if (str === undefined) str = "";
    if (str === 0) str = "0";
    if (anchorXX === undefined) anchorXX = 0.5;
    if (anchorYY === undefined) anchorYY = 0.5;

    var label = cc.LabelTTF.create(str, fontName, fontSize);
    label.setDimensions(cc.size(width, 0));

    label.attr({
        anchorX: anchorXX,
        anchorY: anchorYY,
        x: xx,
        y: yy
    });
    label.setColor(fontColor);
    // 设置左对齐（C++上有用）
    label.setHorizontalAlignment(cc.TEXT_ALIGNMENT_LEFT);

    if (height > 0)
    {
        var hh = height;
        while (label.getContentSize().height > height)
        {
            if (label.getContentSize().height == hh)
                break;

            hh = label.getContentSize().height;
            label.setFontSize(--fontSize);
            if (fontSize <= 2)
                break;
        }
    }

    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(label);
        else
            parentContent.addChild(label);
    }
    if (width == 0) NumUnit.fitInButton(label, parentContent);

    return label;
};

/**
 * Chữ một dòng nằm giữa một nút: dài hơn nút thì thu nhỏ cho vừa (không lòi ra ngoài, không xuống dòng),
 * kể cả khi đổi chữ sau này bằng setString.
 */
NumUnit.fitInButton = function(label, parent) {
    if (!label || !parent) return;
    var isButton = (typeof cc.MenuItem !== "undefined" && parent instanceof cc.MenuItem) ||
                   (typeof ccui.Button !== "undefined" && parent instanceof ccui.Button);
    if (!isButton) return;
    var pw = parent.getContentSize().width;
    if (!(pw > 0)) return;
    // chỉ nhãn đặt giữa nút (nhãn tiêu đề của nút), không đụng chữ phụ đặt lệch một bên
    if (Math.abs(label.getAnchorPoint().x - 0.5) > 0.01 || Math.abs(label.x - pw / 2) > pw * 0.2) return;
    label._nrFitMax = pw - 16;
    label._nrFitBase = label.getScale() || 1;
    var fit = function() {
        var w = label.getContentSize().width;
        label.setScale(w * label._nrFitBase > label._nrFitMax ? label._nrFitMax / w : label._nrFitBase);
    };
    fit();
    if (!label._nrFitHooked) {
        label._nrFitHooked = true;
        var setStr = label.setString;
        label.setString = function(s) { setStr.call(label, s); fit(); };
    }
};

/**
 * 创建一个需要解析的文本label
 * @param x
 * @param y
 * @param parent
 * @param str 解析文本
 * @param paras 参数
 * @param color
 * @param fontName
 * @param width
 * @param height
 * @param anchorX
 * @param anchorY
 * @returns {*}
 */
NumUnit.initLabelWithStrParser = function(x, y, parent, str, paras, color, fontName, width, height, anchorX, anchorY, outLineColor, outlineSize) {
    if (!str) return null;
    width = width || 0;
    color = color || cc.color.WHITE;
    fontName = fontName || font.font_name;
    if (anchorX === undefined || anchorX == null) anchorX = 0.5;
    if (anchorY === undefined || anchorY == null) anchorY = 0.5;

    var fontSize = null;
    var originContent = null;
    var originArr = str.match(/\[f\d*\]([\s\S]*)\[\/f\]/);
    if (originArr && originArr.length > 1)
    {
        originContent = originArr[1];
    } else
    {
        originContent = str;
    }
    var fontArr = str.match(/\[f(\d*)\]/);

    if (fontArr && fontArr.length > 1)
    {
        fontSize = fontArr[1];
    } else
    {
        fontSize = 0;
    }

    height = height || /*fontSize*/0;

    if (paras)
    {
        for (var i = 0; i < paras.length; i++)
        {
            originContent = originContent.replace("{$" + i + "}", paras[i]);
        }
    }
    var label = cc.LabelTTF.create(originContent, fontName, fontSize);
    label.setDimensions(cc.size(width, height));

    label.attr({
        anchorX: anchorX,
        anchorY: anchorY,
        x: x,
        y: y
    });
    label.setColor(color);
    // 设置左对齐（C++上有用）
    label.setHorizontalAlignment(cc.TEXT_ALIGNMENT_LEFT);

    if (outLineColor && outlineSize)
        label.enableStroke(outLineColor, outlineSize);

    if (parent)
    {
        if (parent instanceof ccui.Widget)
            parent.addNode(label);
        else
            parent.addChild(label);
    }
    if (width == 0) NumUnit.fitInButton(label, parent);

    return label;
};

/**
 * 解析带标记字符
 * @returns {*}
 */
NumUnit.stringParser = function() {
    var args = arguments;
    var l = args.length;
    if (l < 1)
        return "";

    var str = args[0];
    var strResult = str.match(/\[f\d*\]([\s\S]*)\[\/f\]/);
    if (strResult)
    {
        str = strResult[1];
    }

    var needToFormat = true;
    if (typeof str == "object")
    {
        needToFormat = false;
    }
    for (var i = 1; i < l; ++i)
    {
        var arg = args[i];
        if (needToFormat)
        {
            while (true)
            {
                var result = null;
                result = str.match(/\{\$\d*\}/);
                if (result)
                    str = str.replace("{$" + (i - 1) + "}", arg);
                else
                    str += "    " + arg;
                break;
            }
        } else
            str += "    " + arg;
    }
    return str;
};

/**
 * 描边文本
 * @param width     width == 0 无限长
 * @param height    height 多少都没用，无效果
 * @returns {LabelTTF}
 */
NumUnit.initLabelYellow = function(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY) {
    var label = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY);
    label.enableStroke(gameColor.btn_yellow, 3);
    return label;
};

NumUnit.initLabelBlue = function(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY) {
    var label = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY);
    label.enableStroke(gameColor.btn_blue, 3);
    return label;
};

NumUnit.initLabelBlack = function(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY) {
    var label = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY);
    label.enableStroke(cc.color.BLACK, 3);
    return label;
};


/**
 * 两色文本  (只有一行)
 * @param anchorXX 只能是 0, 0.5, 1  (默认 0)    // 0.5 是两字中间 非全部字的中间
 * @returns 返回前、后部分的 Label 数组
 */
// NR: giữ khung nổi (tooltip...) nằm trong màn hình: đụng mép dưới thì đẩy lên, mép trên / phải thì kéo vào. Tính theo
// điểm neo của khung, khung gắn thẳng vào scene (toạ độ thế giới).
NumUnit.nrKeepOnScreen = function(node, margin) {
    if (!node) return;
    margin = margin === undefined ? 8 : margin;
    var w = node.width * node.scaleX, h = node.height * node.scaleY;
    var ax = node.anchorX, ay = node.anchorY;
    var left = node.x - ax * w, bottom = node.y - ay * h;
    if (bottom < margin) bottom = margin;
    if (bottom + h > WINSIZE.height - margin) bottom = Math.max(margin, WINSIZE.height - margin - h);
    if (left + w > WINSIZE.width - margin) left = WINSIZE.width - margin - w;
    if (left < margin) left = margin;
    node.setPosition(left + ax * w, bottom + ay * h);
};

NumUnit.initLabelTwoColor = function(xx, yy, parentContent, fontSize, str, fontColor, str2, fontColor2, anchorXX, anchorYY, fontName) {

    if (anchorXX === undefined) anchorXX = 0;
    if (anchorYY === undefined) anchorYY = 0;

    var txt = null;
    var txt2 = null;
    if (anchorXX == 0)
    {
        txt = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, 0, 0, 0, anchorYY);
        txt2 = NumUnit.initLabel(xx + txt.getContentSize().width, yy, parentContent, fontSize, str2, fontColor2, fontName, 0, 0, 0, anchorYY);
    } else if (anchorXX == 0.5)
    {
        txt = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, 0, 0, 1, anchorYY);
        txt2 = NumUnit.initLabel(xx, yy, parentContent, fontSize, str2, fontColor2, fontName, 0, 0, 0, anchorYY);
    } else if (anchorXX == 1)
    {
        txt2 = NumUnit.initLabel(xx, yy, parentContent, fontSize, str2, fontColor2, fontName, 0, 0, 1, anchorYY);
        txt = NumUnit.initLabel(xx - txt2.getContentSize().width, yy, parentContent, fontSize, str, fontColor, fontName, 0, 0, 1, anchorYY);
    }

    return [txt, txt2];
};

/**
 * 三段 两色文本  (只能左中对齐，且只有一行)
 * @returns txt
 */
NumUnit.initLabelThree = function(xx, yy, parentContent, fontSize, str1, str2, str3, fontColor1, fontColor2, fontName) {

    var txt = NumUnit.initLabel(xx, yy, parentContent, fontSize, str1, fontColor1, fontName, 0, 0, 0, 0.5);
    var txt2 = NumUnit.initLabel(txt.x + txt.getContentSize().width, yy, parentContent, fontSize, str2, fontColor2, fontName, 0, 0, 0, 0.5);
    var txt3 = NumUnit.initLabel(txt2.x + txt2.getContentSize().width, yy, parentContent, fontSize, str3, fontColor1, fontName, 0, 0, 0, 0.5);

    return txt;
};

/**
 * 闪红光文本
 * @returns  Label
 */
NumUnit.initLabelLight = function(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY) {
    var txt = NumUnit.initLabel(xx, yy, parentContent, fontSize, str, fontColor, fontName, width, height, anchorXX, anchorYY);

    var color_action = cc.TintBy.create(0.8, 0, -255, -255);
    var color_back = color_action.reverse();
    var seq = cc.Sequence.create(color_action, color_back);
    txt.runAction(cc.RepeatForever.create(seq));

    return txt;
};

/**
 * BMFont文本
 * @param fontName  font.font_green_fnt || font.font_red_fnt || font.font_yellow_fnt
 * @returns {Label}
 */
NumUnit.initLabelBMF = function(xx, yy, parentContent, fontSize, str, fontName, anchorXX, anchorYY) {
    if (anchorXX === undefined) anchorXX = 0.5;
    if (anchorYY === undefined) anchorYY = 0.5;

    var txt = cc.LabelBMFont.create(str, fontName);
    txt.anchorX = anchorXX;
    txt.anchorY = anchorYY;
    txt.scaleX = txt.scaleY = fontSize / 30;
    txt.setPosition(xx, yy);
    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(txt);
        else
            parentContent.addChild(txt);
    }

    return txt;
};

/**
 * 按宽度裁切文本
 * 返回设定宽度的 一定数量的字符 数组
 * @returns {Array}
 */
NumUnit.splitStr = function(str, width, fontName, fontSize) {
    fontName = fontName || font.font_name;

    var getWidth = function(str) {
        var tmpLabel = cc.LabelTTF.create(str, fontName, fontSize);
        return tmpLabel.getContentSize().width;
    };

    var c = str.length,
        i = 0,
        l = parseInt(width / fontSize, 10),
        lines = [];

    while (i < c)
    {
        var last = current = '';

        while (true)
        {
            if (i + l > c)
            {
                break;
            }

            var s = str.substr(i, l);
            if (s.indexOf("\n") > 0)
            {
                l = s.indexOf("\n");
                str = str.replace(/\n/, "");
                break;
            }
            var w = getWidth(s);

            if (w != width)
            {
                if (w > width)
                {
                    current = '-';
                    l--;
                } else
                {
                    current = '+';
                    l++;
                }

                if (last && last != current)
                {
                    if (current == '+')
                    {
                        l--;
                    }
                    break;
                }

                last = current;

            } else
            {
                break;
            }
        }

        lines.push(str.substr(i, l));
        i += l;
    }

    return lines;
};

/** 将数字转成三个一逗号 */
NumUnit.formatNum = function(n) {
    var b = parseInt(n).toString();
    var len = b.length;
    if (len <= 3) { return b; }
    var r = len % 3;
    return r > 0 ? b.slice(0, r) + "," + b.slice(r, len).match(/\d{3}/g).join(",") : b.slice(r, len).match(/\d{3}/g).join(",");
};

/** 图片 sprite */
// NR: ảnh vật phẩm "$" (item 99001, icon 9900) là file riêng res/nr_dollar.png, đăng ký thành khung "item_9900.jpg" để
// mọi màn vẽ vật phẩm theo "#item_<icon>.jpg" (thư, giftcode, phần thưởng...) đều hiện được.
// NR: tướng thêm từ bản cập nhật gốc (tools/add_kinshiki.py): ảnh mặt / icon kỹ năng là ảnh riêng res/nr_hero/<tên>.png,
// đăng ký thành khung cùng tên atlas ("head_11070.jpg" trong hero_head, "skill_21071.jpg" trong skill_ex).
var NrHeroFrames = {
    LIST: ["head_11080", "head_11081", "skill_21081", "skill_21082", "skill_21083", "skill_21084", "skill_21085", "skill_41081", "skill_41082",
           "head_11070", "head_11071", "skill_21071", "skill_21072", "skill_21073", "skill_21074", "skill_21075",
           "skill_41071", "skill_41072",
           // thiên phú 6P Naruto / Lone Wolf Sasuke (tools/add_talents.py)
           "skill_40811", "skill_40812", "skill_40941", "skill_40942",
           // trang phục Toneri Băng Tuyết (SkinView.js): ảnh mặt skin
           "head_19710", "head_19711",
           // mộc nhân bãi tập (DummyView.js)
           "head_19990",
           // icon kỹ năng / thiên phú Toneri Tuyết Vương (NrSkin.LIST icons)
           "skill_920711", "skill_920712", "skill_920713", "skill_920714", "skill_920715", "skill_940711", "skill_940712"],
    ensure: function(frame) {
        if (cc.spriteFrameCache.getSpriteFrame(frame))
            return true;
        var tex = cc.textureCache.addImage("res/nr_hero/" + frame.replace(".jpg", ".png"));
        if (!tex)
            return false;
        var s = tex.getContentSize();
        cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, s.width, s.height)), frame);
        return true;
    },
    ensureAll: function() {
        for (var i = 0; i < NrHeroFrames.LIST.length; i++)
            NrHeroFrames.ensure(NrHeroFrames.LIST[i] + ".jpg");
    },
    has: function(frame) {
        return NrHeroFrames.LIST.indexOf(frame.replace(/^#/, "").replace(".jpg", "")) >= 0;
    }
};

// NR: icon vật phẩm thay bằng ảnh riêng (thay cả khung cũ cùng tên trong atlas item.plist; atlas nạp lại thì gắn lại).
var NrItemIcons = { "item_1019.jpg": "res/event_noel/item_1019.png" }; // Vớ Giáng Sinh (sự kiện Noel)

NumUnit.nrEnsureFrame = function(name) {
    var nrHt = typeof name === "string" ? /^#?(hero_type_[1-6])\.png$/.exec(name) : null;
    if (nrHt) {
        var nrHtTex = cc.textureCache.addImage("res/nr_" + nrHt[1] + ".png");
        var nrHtOld = cc.spriteFrameCache.getSpriteFrame(nrHt[1] + ".png");
        if (nrHtTex && (!nrHtOld || nrHtOld.getTexture() !== nrHtTex)) {
            var nrHtSz = nrHtTex.getContentSize();
            cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(nrHtTex, cc.rect(0, 0, nrHtSz.width, nrHtSz.height)), nrHt[1] + ".png");
        }
        return;
    }
    if (typeof name === "string") {
        var nrKey = name.charAt(0) === "#" ? name.substr(1) : name;
        if (NrItemIcons[nrKey]) {
            var nrTex = cc.textureCache.addImage(NrItemIcons[nrKey]);
            var nrOld = cc.spriteFrameCache.getSpriteFrame(nrKey);
            if (nrTex && (!nrOld || nrOld.getTexture() !== nrTex))
                cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(nrTex, cc.rect(0, 0, 90, 90)), nrKey);
            return;
        }
    }
    if (typeof name === "string" && NrHeroFrames.has(name)) {
        NrHeroFrames.ensure(name.replace(/^#/, ""));
        return;
    }
    if (name !== "#item_9900.jpg" || cc.spriteFrameCache.getSpriteFrame("item_9900.jpg"))
        return;
    var tex = cc.textureCache.addImage("res/nr_dollar.png");
    if (tex)
        cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, 90, 90)), "item_9900.jpg");
};

// NR: khung / avatar động (nhiều hình lặp lại như GIF). Ảnh từng hình ở res/nr_anim (tools/add_anim_heads.py), đăng ký
// thành khung "item_<id>.png" / "head_<id>.jpg" (= hình 1) nên mọi màn vẽ theo tên đó vẫn hiện được; các chỗ tạo ảnh chung
// (cc.Sprite.create, setSpriteFrame theo tên, nút ccui.Button) tự chạy hình. Nút: nền trong suốt cùng cỡ + ảnh động con.
// NR: khoảng chừa trên dòng đầu các bảng xếp hạng (Đấu trường, Lôi Đài, Tháp, liên server, Top Nạp): khung Top Server
// (780/781) ở tỉ lệ 0.75 cao hơn dòng ~30px, không chừa thì vương miện của hạng 1 bị khung cuộn cắt phẳng.
var NR_RANK_TOP_PAD = 32;
// chỉ chừa khi hạng 1 (dòng đầu, first = dữ liệu dòng có .icon) đeo khung Top Server; không thì 0 để đầu bảng khỏi trống một khoảng
var NR_rankTopPad = function(first) {
    var icon = first && first.icon;
    return (typeof NrTopRecharge !== "undefined" && NrTopRecharge.isTopFrame(icon)) ? NR_RANK_TOP_PAD : 0;
};

// NR: khung avatar (vật phẩm loại khung) ở danh sách phần thưởng (đính kèm thư...): dựng trong ô đúng cỡ icon vật phẩm
// (viền vật phẩm 100x100, neo trái-giữa tại xx,yy như initImageTwo(..., 0, 0)), khung canh giữa ô và co vừa ô. Trước đây
// đặt thẳng ảnh khung (mỗi khung một cỡ, khung động 228x258) nên lệch hàng và đè chữ số lượng. Trả về ô (chưa thu nhỏ):
// nơi gọi đặt scale như icon vật phẩm.
NumUnit.nrFrameIcon = function(xx, yy, frameName, parentContent) {
    var box = 100, ref = cc.spriteFrameCache.getSpriteFrame("item_frame_1.png");
    if (ref) box = Math.max(ref.getOriginalSize().width, ref.getOriginalSize().height);
    var node = new cc.Node();
    node.setContentSize(cc.size(box, box));
    node.setAnchorPoint(0, 0.5);
    node.setPosition(xx, yy);
    var sp = cc.Sprite.create(frameName); // cc.Sprite.create: khung động tự chạy hình
    if (sp) {
        sp.setPosition(box / 2, box / 2);
        // khung là viền mảnh quanh lỗ avatar: cho to hơn ô một chút (1.4) để trông cỡ ngang icon vật phẩm, vẫn chưa chạm
        // chữ số lượng (đặt cách mép trái ô 45/0.35 ≈ 128)
        if (sp.width > 0 && sp.height > 0) sp.setScale(Math.min(box * 1.4 / sp.width, box * 1.4 / sp.height));
        node.addChild(sp);
    }
    if (parentContent) {
        if (parentContent instanceof ccui.Widget) parentContent.addNode(node, 0);
        else parentContent.addChild(node, 0);
    }
    return node;
};

// NR: avatar (vật phẩm loại avatar) trong viền vật phẩm: ảnh head_*.jpg vuông 100x100 bằng cả viền, còn viền item_frame_*
// vát góc nên góc ảnh lòi ra ngoài. Cắt ảnh theo mặt nạ bo góc bag_mask (82x84 trong ô 90) phóng 1.07 ≈ lòng viền (86) +
// lấn dưới viền 1px; tham số như initImageTwo(xx, yy, ảnh, viền, cha, index, neoX, neoY).
NumUnit.nrHeadIcon = function(xx, yy, iconId, quality, parentContent, index, anchorXX, anchorYY) {
    var tex = "#head_" + iconId + ".jpg";
    NumUnit.nrEnsureFrame(tex);
    var img = NumUnit.initClippingImage(xx, yy, tex, "#item_frame_" + quality + ".png", UiRes.bag_mask, parentContent, index, anchorXX, anchorYY);
    var kids = img.getChildren();
    for (var i = 0; i < kids.length; i++) {
        if (kids[i] instanceof cc.ClippingNode && kids[i].getStencil()) kids[i].getStencil().setScale(1.07);
    }
    return img;
};

// NR: co chữ cho vừa bề rộng maxW (chỉ thu nhỏ khi tràn; gọi lại sau setString cũng đúng)
NumUnit.nrFitWidth = function(lbl, maxW) {
    if (!lbl) return lbl;
    lbl.setScale(1);
    if (maxW > 0 && lbl.width > maxW) lbl.setScale(maxW / lbl.width);
    return lbl;
};

// NR: tên (neo trái) + số đi kèm ngay sau tên, cả cụm không được vượt quá rightX: dài quá thì co cả 2 cho vừa
NumUnit.nrFitNameNum = function(name, num, rightX) {
    if (!name || !num) return;
    var gap = num.x - (name.x + name.width);
    var total = name.width + gap + num.width;
    var avail = rightX - name.x;
    if (avail <= 0 || total <= avail) return;
    var s = avail / total;
    name.setScale(s);
    num.setScale(s);
    num.x = name.x + (name.width + gap) * s;
};

// NR: chữ khung xem chi tiết (bấm giữ icon) cho vật phẩm avatar / khung avatar: bảng item để trống func / intro (client
// hiện "0" / "0") và "Số lượng có" không hợp (sở hữu một lần). Trả {intro, status} hoặc null với vật phẩm khác.
NumUnit.nrAvatarItemTip = function(item) {
    if (!item || (item.item_type != ITEMTYPE_HEROHEAD && item.item_type != ITEMTYPE_HEADFRAME)) return null;
    var owned = typeof gamePlayer !== "undefined" && gamePlayer.findItemNum(item.id) > 0;
    return {
        intro: item.item_type == ITEMTYPE_HEROHEAD ? NR_T("Ảnh đại diện. Nhận xong bấm vào avatar của bạn > Đổi avatar để dùng.")
            : NR_T("Khung avatar. Nhận xong bấm vào avatar của bạn > Đổi khung để dùng."),
        status: owned ? NR_T("Đã sở hữu") : NR_T("Chưa sở hữu")
    };
};

var NrAnim = {
    LIST: {
        "item_780.png": { file: "res/nr_anim/frame_780_", blank: "res/nr_anim/blank_frame_780.png", n: 6, w: 228, h: 258 },
        "item_781.png": { file: "res/nr_anim/frame_780_", blank: "res/nr_anim/blank_frame_780.png", n: 6, w: 228, h: 258 }, // Top Server 24h
        "item_782.png": { file: "res/nr_anim/frame_782_", blank: "res/nr_anim/blank_frame_782.png", n: 6, w: 296, h: 296 }, // Vô Đối (thưởng Top Nạp, tools/add_vodoi_frame.py)
        "item_783.png": { file: "res/nr_anim/frame_782_", blank: "res/nr_anim/blank_frame_782.png", n: 6, w: 296, h: 296 }, // Vô Đối 24h
        "item_784.png": { file: "res/nr_anim/frame_784_", blank: "res/nr_anim/blank_frame_784.png", n: 18, w: 228, h: 228 }, // Tuổi Thơ (tools/add_tuoitho_frame.py)
        "item_785.png": { file: "res/nr_anim/frame_784_", blank: "res/nr_anim/blank_frame_784.png", n: 18, w: 228, h: 228 }, // Tuổi Thơ 24h
        "item_790.png": { file: "res/nr_anim/frame_790_", blank: "res/nr_anim/blank_frame_790.png", n: 32, w: 216, h: 168 }, // Tuyết Hoa 2 (tuyết rơi)
        // khung động thay khung tĩnh cùng mã (tools/add_anim_frames.py, ảnh gốc Export/Khung moi, 80 ms/hình)
        "item_303.png": { file: "res/nr_anim/frame_303_", blank: "res/nr_anim/blank_frame_303.png", n: 20, w: 218, h: 164, delay: 0.08 }, // boruto
        "item_305.png": { file: "res/nr_anim/frame_305_", blank: "res/nr_anim/blank_frame_305.png", n: 36, w: 220, h: 170, delay: 0.08 }, // Isshiki
        "item_306.png": { file: "res/nr_anim/frame_306_", blank: "res/nr_anim/blank_frame_306.png", n: 20, w: 220, h: 260, delay: 0.08 }, // Baryon
        "item_760.png": { file: "res/nr_anim/frame_760_", blank: "res/nr_anim/blank_frame_760.png", n: 30, w: 196, h: 154, delay: 0.08 }, // Giáng Sinh 2026
        "head_19001.jpg": { file: "res/nr_anim/head_19001_", blank: "res/nr_anim/blank_head_19001.png", n: 6, w: 100, h: 100 },
        "head_19002.jpg": { file: "res/nr_anim/head_19002_", blank: "res/nr_anim/blank_head_19002.png", n: 9, w: 100, h: 100 } // Haku Tuyết Sương
    },
    DELAY: 0.12,
    TAG: 7801,
    // avatar không có hình nhân vật riêng (res/character/skeleton_<avatar>): màn liên server vẽ hình tướng này
    // hình toàn thân cho avatar động (không có hình riêng): chọn dạng giống avatar nhất (user 25/11/2026) — Itachi Last Stand đeo
    // băng trán -> Itachi thường 10120 (thức tỉnh không băng trán); Haku Tuyết Sương có băng trán, không mặt nạ -> Haku thức
    // tỉnh 10191 (thường đeo mặt nạ thợ săn)
    BODY: { 19001: 10120, 19002: 10191 },

    body: function(icon) {
        return NrAnim.BODY[icon] || icon;
    },
    _frames: {},

    // tên khung động (bỏ "#"), không phải thì null
    key: function(name) {
        if (typeof name !== "string")
            return null;
        if (name.charAt(0) === "#")
            name = name.substr(1);
        return NrAnim.LIST[name] ? name : null;
    },

    // đăng ký các hình (lần đầu) — trả mảng cc.SpriteFrame
    frames: function(k) {
        if (NrAnim._frames[k])
            return NrAnim._frames[k];
        var d = NrAnim.LIST[k], out = [];
        for (var i = 1; i <= d.n; i++) {
            var tex = cc.textureCache.addImage(d.file + i + ".png");
            if (!tex)
                return [];
            var f = new cc.SpriteFrame(tex, cc.rect(0, 0, d.w, d.h));
            cc.spriteFrameCache.addSpriteFrame(f, "nr_anim_" + k + "_" + i);
            out.push(f);
        }
        cc.spriteFrameCache.addSpriteFrame(out[0], k);
        var bt = cc.textureCache.addImage(d.blank);
        if (bt)
            cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(bt, cc.rect(0, 0, d.w, d.h)), "nr_anim_blank_" + k);
        NrAnim._frames[k] = out;
        return out;
    },

    ensureAll: function() {
        for (var k in NrAnim.LIST)
            NrAnim.frames(k);
    },

    ensure: function(name) {
        var k = NrAnim.key(name);
        if (k)
            NrAnim.frames(k);
        return k;
    },

    // chạy hình trên sprite (tên không phải khung động thì dừng hình cũ nếu có)
    play: function(sprite, name) {
        if (!sprite || !sprite.stopActionByTag)
            return;
        sprite.stopActionByTag(NrAnim.TAG);
        var k = NrAnim.ensure(name);
        if (!k)
            return;
        var fr = NrAnim.frames(k);
        if (fr.length < 2)
            return;
        var act = cc.repeatForever(cc.animate(new cc.Animation(fr, NrAnim.LIST[k].delay || NrAnim.DELAY))); // delay riêng từng khung (mặc định 0.12)
        act.setTag(NrAnim.TAG);
        sprite.runAction(act);
    },

    // MenuItemImage tạo từ tên khung (MainScene): thay ảnh thường / bấm bằng ảnh động
    menuItem: function(item, name) {
        if (!NrAnim.ensure(name))
            return;
        item.setNormalImage(cc.Sprite.create(name));
        item.setSelectedImage(cc.Sprite.create(name));
    },

    install: function() {
        if (NrAnim._installed)
            return;
        NrAnim._installed = true;

        var create = cc.Sprite.create;
        cc.Sprite.create = function(a) {
            var k = NrAnim.ensure(a);
            var s = create.apply(cc.Sprite, arguments);
            if (k && s)
                NrAnim.play(s, k);
            return s;
        };

        var setFrame = cc.Sprite.prototype.setSpriteFrame;
        cc.Sprite.prototype.setSpriteFrame = function(f) {
            if (typeof f !== "string")
                return setFrame.apply(this, arguments); // khung hình (cả lúc hình động tự đổi) đi thẳng
            NrAnim.ensure(f);
            var r = setFrame.apply(this, arguments);
            NrAnim.play(this, f);
            return r;
        };

        var load = ccui.Button.prototype.loadTextures;
        ccui.Button.prototype.loadTextures = function(normal, selected, disabled, texType) {
            var old = this.getChildByTag(NrAnim.TAG);
            if (old)
                old.removeFromParent(true);
            var k = NrAnim.ensure(normal);
            if (!k)
                return load.apply(this, arguments);
            var blank = "nr_anim_blank_" + k;
            load.call(this, blank, blank, "", ccui.Widget.PLIST_TEXTURE);
            var sp = cc.Sprite.create("#" + k);
            sp.setPosition(NrAnim.LIST[k].w / 2, NrAnim.LIST[k].h / 2);
            sp.setTag(NrAnim.TAG);
            this.addChild(sp);
        };
    }
};
NrAnim.install();

// NR: Giày / Dây chuyền dùng chung MỘT ảnh cho +0..+5 nên lên sao không thấy sao tăng (nhẫn cụ khác có sao vẽ sẵn trong
// ảnh từng cấp). Ảnh có sao ở res/nr_tool/equip_<img>_<n>.png (tools/add_tool_stars.py), đăng ký thành khung
// "equip_<img>_<n>.jpg" rồi đổi img_id của nhẫn cụ đó -> mọi màn vẽ "#equip_" + img_id + ".jpg" tự có sao.
// Số sao = số "+" = (level - 40) / 10.
var NrToolStar = {
    LIST: { "50013": [1], "50020": [1, 2, 3, 4, 5], "50021": [1, 2, 3, 4, 5] },
    _ok: {},

    // đăng ký khung (lần đầu / khi bị xoá khỏi cache); false nếu không có ảnh
    ensure: function(name) {
        if (NrToolStar._ok[name] && cc.spriteFrameCache.getSpriteFrame(name))
            return true;
        var tex = cc.textureCache.addImage("res/nr_tool/" + name.replace(".jpg", ".png"));
        if (!tex)
            return false;
        cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, 90, 90)), name);
        NrToolStar._ok[name] = true;
        return true;
    },

    ensureAll: function() {
        for (var id in NrToolStar.ITEM_ICON)
            NrToolStar.ensure("item_" + NrToolStar.ITEM_ICON[id] + ".jpg");
        for (var img in NrToolStar.LIST)
            for (var i = 0; i < NrToolStar.LIST[img].length; i++)
                NrToolStar.ensure("equip_" + img + "_" + NrToolStar.LIST[img][i] + ".jpg");
    },

    // Tinh hoa dây chuyền (10700 / 10710) mượn ảnh Tinh chất băng đô: ảnh riêng res/nr_tool/item_1070|1071.png
    // (tools/add_essence_icons.py) -> khung "item_1070.jpg" / "item_1071.jpg"
    ITEM_ICON: { 10700: "1070", 10710: "1071", 99710: "99710" }, // 99710: vật phẩm trang phục Toneri Băng Tuyết (SkinView.js)

    applyItems: function(items) {
        for (var id in NrToolStar.ITEM_ICON) {
            var it = items[id], icon = NrToolStar.ITEM_ICON[id];
            if (it && NrToolStar.ensure("item_" + icon + ".jpg"))
                it.icon_id = icon;
        }
    },

    // Config.ninja_tool vừa nạp: đổi img_id các món có sao
    apply: function(tools) {
        for (var id in tools) {
            var t = tools[id], ns = NrToolStar.LIST[String(t.img_id)];
            if (!ns)
                continue;
            var n = Math.floor((Number(t.level) - 40) / 10);
            if (ns.indexOf(n) < 0)
                continue;
            if (NrToolStar.ensure("equip_" + t.img_id + "_" + n + ".jpg"))
                t.img_id = t.img_id + "_" + n;
        }
    }
};

// NR: chữ + đồng xu $ phía sau (thay ký hiệu "$"): "Hiện có: 100 (xu)", "500 (xu)". anchorX: 0 trái / 0.5 giữa / 1 phải;
// black: chữ viền đen. Trả node có setText(chữ) để đổi số.
NumUnit.nrDollarText = function(parent, x, y, fontSize, text, color, anchorX, black) {
    var node = new cc.Node();
    node.setAnchorPoint(anchorX === undefined ? 0 : anchorX, 0.5);
    node.setPosition(x, y);
    parent.addChild(node, 1);
    var label = (black ? NumUnit.initLabelBlack : NumUnit.initLabel)(0, 0, node, fontSize, "", color, null, 0, 0, 0, 0.5);
    var coin = NumUnit.initImage(0, 0, "res/nr_dollar_coin.png", node);
    coin.scale = fontSize * 1.1 / 64;
    node.setText = function(t) {
        label.setString(String(t));
        var lw = label.getContentSize().width, cw = 64 * coin.scale, h = Math.max(label.getContentSize().height, cw), gap = fontSize * 0.2;
        label.setPosition(0, h / 2);
        coin.setPosition(lw + gap + cw / 2, h / 2);
        node.setContentSize(cc.size(lw + gap + cw, h));
    };
    node.setText(text);
    return node;
};

NumUnit.initImage = function(xx, yy, textureName, parentContent, index, anchorXX, anchorYY) {
    NumUnit.nrEnsureFrame(textureName);

    if (index === undefined)
        index = 0;
    if (anchorXX === undefined)
        anchorXX = 0.5;
    if (anchorYY === undefined)
        anchorYY = 0.5;

    var img = cc.Sprite.create(textureName);
    img.anchorX = anchorXX;
    img.anchorY = anchorYY;
    img.x = xx;
    img.y = yy;
    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(img, index);
        else
            parentContent.addChild(img, index);
    }

    return img;
};

/**
 *  两图片合一
 *  scale 只缩小下层图
 */
NumUnit.initImageTwo = function(xx, yy, textureBottom, textureTop, parentContent, index, anchorXX, anchorYY, scale) {
    NumUnit.nrEnsureFrame(textureBottom);

    if (index === undefined)
        index = 0;
    if (scale === undefined)
        scale = 1;
    if (anchorXX === undefined)
        anchorXX = 0.5;
    if (anchorYY === undefined)
        anchorYY = 0.5;

    var img_bottom = null;
    if (typeof (textureBottom) === "string")
        img_bottom = cc.Sprite.create(textureBottom);
    else
        img_bottom = textureBottom;

    var img_top = null;
    if (typeof (textureTop) === "string")
        img_top = cc.Sprite.create(textureTop);
    else
        img_top = textureTop;

    var wid = img_bottom.width >= img_top.width ? img_bottom.width : img_top.width;
    var hei = img_bottom.height >= img_top.height ? img_bottom.height : img_top.height;

    var img = cc.Sprite.create();
    img.width = wid;
    img.height = hei;
    img.anchorX = anchorXX;
    img.anchorY = anchorYY;
    img.x = xx;
    img.y = yy;

    img_bottom.scale = scale;
    img_bottom.setPosition(wid / 2, hei / 2);
    img_top.setPosition(wid / 2, hei / 2);
    img.addChild(img_bottom);
    img.addChild(img_top);

    

    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(img, index);
        else
            parentContent.addChild(img, index);
    }

    return img;
};

/** 图片 UI ImageView */
NumUnit.initImageUI = function(xx, yy, textureName, parentContent, index, anchorXX, anchorYY) {

    if (index === undefined)
        index = 0;
    if (anchorXX === undefined)
        anchorXX = 0.5;
    if (anchorYY === undefined)
        anchorYY = 0.5;

    var imageView = ccui.ImageView.create();
    var texType = ccui.Widget.LOCAL_TEXTURE;
    if (textureName[0] === "#")
    {
        texType = ccui.Widget.PLIST_TEXTURE;
        textureName = textureName.substr(1, textureName.length - 1);
    }

    imageView.loadTexture(textureName, texType);
    imageView.anchorX = anchorXX;
    imageView.anchorY = anchorYY;
    imageView.x = xx;
    imageView.y = yy;

    if (parentContent)
    {
        parentContent.addChild(imageView, index);
    }

    return imageView;
};

/**
 * 物品、装备裁切外框
 * @param textureBottom // 底图（被遮罩） string || cc.Sprite
 * @param textureTop    // 表面图 可为 null  || string || cc.Sprite
 * @param textureMask   // 遮罩图 UiRes.team_frame_mask || UiRes.hun_mask || UiRes.bag_ma
 * @param scale         // 只对 textureBottom / img_bottomsk
 */
NumUnit.initClippingImage = function(xx, yy, textureBottom, textureTop, textureMask, parentContent, index, anchorXX, anchorYY, scale) {

    if (index === undefined)
        index = 0;
    if (anchorXX === undefined)
        anchorXX = 0.5;
    if (anchorYY === undefined)
        anchorYY = 0.5;
    if (scale === undefined)
        scale = 1;

    var img_bottom = null;
    if (typeof (textureBottom) === "string")
        img_bottom = cc.Sprite.create(textureBottom);
    else
        img_bottom = textureBottom;

    img_bottom.scale = scale;

    var wid = img_bottom.width;
    var hei = img_bottom.height;

    if (textureTop)
    {
        var img_top = null;
        if (typeof (textureTop) === "string")
            img_top = cc.Sprite.create(textureTop);
        else
            img_top = textureTop;

        wid = img_bottom.width >= img_top.width ? img_bottom.width : img_top.width;
        hei = img_bottom.height >= img_top.height ? img_bottom.height : img_top.height;
    }

    var img = cc.Node.create();
    img.width = wid;
    img.height = hei;
    img.anchorX = anchorXX;
    img.anchorY = anchorYY;
    img.x = xx;
    img.y = yy;

    // 裁切形状图
    var stencil = cc.Sprite.create(textureMask);
    stencil.setPosition(stencil.width / 2, stencil.height / 2);

    var clipper = cc.ClippingNode.create();
    clipper.attr({
        width: stencil.width,
        height: stencil.height,
        anchorX: 0.5,
        anchorY: 0.5,
        x: wid / 2,
        y: hei / 2
    });
    clipper.setAlphaThreshold(0);
    ////clipper.setInverted(true); // 显示裁切后的部分 true  或 裁切掉的部分 false

    clipper.setStencil(stencil);
    //clipper.addChild(stencil);

    img_bottom.setPosition(clipper.width / 2, clipper.width / 2);
    clipper.addChild(img_bottom);
    img.addChild(clipper);

    // 添加外框
    if (img_top)
    {
        img_top.setPosition(wid / 2, hei / 2);
        img.addChild(img_top);
    }

    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(img, index);
        else
            parentContent.addChild(img, index);
    }

    return img;
};

/**
 *  弹窗底图，屏蔽下层点击，用于点击空白处关闭弹窗的地方
 *  textureName     string || cc.Node
 */
NumUnit.initPopupBg = function(xx, yy, textureName, parentContent, index) {
    if (index === undefined)
        index = 0;

    var bg = null;
    if (typeof (textureName) === "string")
        bg = cc.Sprite.create(textureName);
    else
        bg = textureName;

    bg.setPosition(xx, yy);
    if (parentContent)
    {
        parentContent.addChild(bg, index);
    }

    cc.eventManager.addListener(cc.EventListener.create({
        event: cc.EventListener.TOUCH_ONE_BY_ONE,
        swallowTouches: true,
        onTouchBegan: function(touch, event) {
            var target = event.getCurrentTarget();
            var locationInNode = target.convertToNodeSpace(touch.getLocation());
            var s = target.getContentSize();
            var rect = cc.rect(0, 0, s.width, s.height);

            // 点击到背景框
            if (cc.rectContainsPoint(rect, locationInNode))
            {
                return true;
            }
            return false;
        }
    }), bg);

    return bg;
};

/**
 * 9宫格
 * @param type aboard_explain_small.png(1)(小) || aboard_black.png(2)(黑) || aboard_bag.png(3) (小深色)
 *             aborad_panel.png(4)
 */
NumUnit.initScale9Sprite = function(xx, yy, wid, hei, parentContent, type, index, anchorXX, anchorYY) {
    if (type === undefined)
        type = 1;
    if (index === undefined)
        index = 0;
    if (anchorXX === undefined)
        anchorXX = 0.5;
    if (anchorYY === undefined)
        anchorYY = 0.5;

    var img = null;
    if (type == 1)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_explain_small.png", cc.rect(12, 12, 26, 26));
    else if (type == 2)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_black.png", cc.rect(20, 20, 20, 20));
    else if (type == 3)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_bag.png", cc.rect(12, 12, 16, 16));
    else if (type == 4)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aborad_panel.png", cc.rect(15, 15, 30, 30));
    else if (type == 5)
        img = cc.Scale9Sprite.createWithSpriteFrameName("guild_panel.png", cc.rect(90, 30, 90, 30));
    else if (type == 6)
        img = cc.Scale9Sprite.createWithSpriteFrameName("text_di_red.png", cc.rect(350, 0, 100, 44));
    else if (type == 7)
        img = cc.Scale9Sprite.createWithSpriteFrameName("panel_normal_title.png", cc.rect(350, 0, 100, 44));
    else if (type == 8)
        img = cc.Scale9Sprite.createWithSpriteFrameName("mailbox_floor.png", cc.rect(100, 10, 100, 15));
    else if (type == 9)
        img = cc.Scale9Sprite.createWithSpriteFrameName("war_text_bg.png", cc.rect(100, 10, 10, 5));
    else if (type == 10)
        img = cc.Scale9Sprite.createWithSpriteFrameName("war_team_bg.png", cc.rect(100, 20, 10, 5));
    else if (type == 11)
        img = cc.Scale9Sprite.createWithSpriteFrameName("war_map_name_floor.png", cc.rect(30, 10, 5, 4));
    else if (type == 12)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_select.png", cc.rect(20, 20, 20, 20));
    else if (type == 13)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_server.png", cc.rect(20, 20, 10, 10));
    else if (type == 14)
        img = cc.Scale9Sprite.createWithSpriteFrameName("shadow_defend_bg.png", cc.rect(12, 12, 5, 5));
    else if (type == 15)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_explain.png", cc.rect(30, 30, 40, 40));
    else if (type == 16)
        img = cc.Scale9Sprite.createWithSpriteFrameName("mainScene_sudoku.png", cc.rect(15, 15, 10, 5));
    else if (type == 17)
        img = cc.Scale9Sprite.createWithSpriteFrameName("aboard_activity.png", cc.rect(15, 15, 10, 5));

    img.width = wid;
    img.height = hei;
    img.anchorX = anchorXX;
    img.anchorY = anchorYY;

    img.setPosition(xx, yy);

    if (parentContent)
    {
        if (parentContent instanceof ccui.Widget)
            parentContent.addNode(img, index);
        else
            parentContent.addChild(img, index);
    }

    return img;
};

/**
 *  提示信息条
 */
NumUnit.prompts = function(str) {
    if (typeof (str) !== "string")
        return;
    if (str.length <= 0)
        return;

    var txt = NumUnit.initLabel(0, 0, null, 32, str);
    // chữ dài hơn màn hình (trừ lề) thì xuống dòng thay vì tràn ra ngoài khung
    var maxW = WINSIZE.width - 160;
    if (txt.getContentSize().width > maxW)
        txt = NumUnit.initLabel(0, 0, null, 32, str, null, null, maxW);
    txt.setHorizontalAlignment(cc.TEXT_ALIGNMENT_CENTER);

    var bg = NumUnit.initScale9Sprite(WINSIZE.width / 2, WINSIZE.height / 2 - 100, txt.getContentSize().width + 20, txt.getContentSize().height + 14, null, 2);
    var scene = cc.director.getRunningScene();
    scene.addChild(bg, 100);

    txt.setPosition(bg.width / 2, bg.height / 2);
    bg.addChild(txt);

    var action = cc.MoveTo.create(0.3, cc.p(WINSIZE.width / 2, WINSIZE.height / 2));
    var delay = cc.DelayTime.create(3.0);
    var delay2 = cc.DelayTime.create(3.3);
    var fade = cc.FadeTo.create(1.0, 0);
    var remove = function() {
        bg.removeFromParent();
    };
    bg.runAction(cc.Sequence.create(action, delay, fade, cc.CallFunc.create(remove)));
    txt.runAction(cc.Sequence.create(delay2, fade.clone()));
};

/**
 *  提示信息条  无底框 加颜色
 */
NumUnit.promptsColor = function(str, fontName) {
    fontName = fontName || font.font_yellow_fnt;

    var txt = NumUnit.initLabelBMF(0, 0, null, 32, str, fontName);
    txt.setPosition(WINSIZE.width / 2, WINSIZE.height / 2 - 100);
    var scene = cc.director.getRunningScene();
    scene.addChild(txt, 100);

    var action = cc.MoveTo.create(0.3, cc.p(WINSIZE.width / 2, WINSIZE.height / 2));
    var delay = cc.DelayTime.create(3.0);
    var fade = cc.FadeTo.create(1.0, 0);
    var remove = function() {
        txt.removeFromParent();
    };
    txt.runAction(cc.Sequence.create(action, delay, fade, cc.CallFunc.create(remove)));
};

/**
 * 提示信息条  非字符串
 * @param node
 */
NumUnit.promptsNode = function(node) {
    var bg = NumUnit.initScale9Sprite(WINSIZE.width / 2, WINSIZE.height / 2 - 100, node.width + 20, node.height + 14, null, 2);
    var scene = cc.director.getRunningScene();
    scene.addChild(bg, 100);

    node.setPosition(bg.width / 2, bg.height / 2);
    bg.addChild(node);

    var action = cc.MoveTo.create(0.3, cc.p(WINSIZE.width / 2, WINSIZE.height / 2));
    var delay = cc.DelayTime.create(3.0);
    var delay2 = cc.DelayTime.create(3.3);
    var fade = cc.FadeTo.create(1.0, 0);
    var remove = function() {
        bg.removeFromParent();
    };
    bg.runAction(cc.Sequence.create(action, delay, fade, cc.CallFunc.create(remove)));
    var childs = node.getChildren();
    for (var i in childs)
    {
        childs[i].runAction(cc.Sequence.create(delay2.clone(), fade.clone()));
    }
    node.runAction(cc.Sequence.create(delay2.clone(), fade.clone()));
};

/**
 *  提示弹窗
 */
NumUnit.confirm = function(msg, func, showCancelBtn, cancelFunc, customSureBtn, customCancelBtn) {

    cancelFunc = cancelFunc || null;
    customSureBtn = customSureBtn || null;
    customCancelBtn = customCancelBtn || null;

    if (showCancelBtn === undefined)
        showCancelBtn = true;

    var confirm = new Confirm(msg, func, showCancelBtn, cancelFunc, customSureBtn, customCancelBtn);
    cc.director.getRunningScene().addChild(confirm, 200);
    return confirm;
};

/**
 *  提示弹窗 new
 *  size    字体大小
 *  targe   func对象
 */
NumUnit.confirmNew = function(msg, func, targe, size, showCancelBtn, cancelFunc) {

    cancelFunc = cancelFunc || null;

    if (showCancelBtn === undefined)
        showCancelBtn = true;
    if (size === undefined)
        size = 22;

    var confirm = new ConfirmNew(msg, func, targe, size, showCancelBtn, cancelFunc);
    cc.director.getRunningScene().addChild(confirm, 200);
};

/**
 *  给秒数 获取时间  reutrn "00:00"
 */
NumUnit.getTimeString = function(time) {
    if (time < 0)
        return 0;

    var tm = Math.floor(time / 60);
    var ts = Math.floor(time % 60);
    var str = tm < 10 ? "0" + tm : tm;
    str += ":";
    str += ts < 10 ? "0" + ts : ts;

    return str;
};

/**
 *  给秒数 获取时间  return "00:00:00"
 */
NumUnit.getHourString = function(time) {
    if (time < 0)
        return 0;

    var th = Math.floor(time / 3600);
    var tm = Math.floor((time % 3600) / 60);
    var ts = Math.floor((time % 3600) % 60);
    if (th < 10) th = "0" + th;
    if (tm < 10) tm = "0" + tm;
    if (ts < 10) ts = "0" + ts;

    return th + ":" + tm + ":" + ts;
};

/**
 *  给时间搓 获取时间  return "00-00-00 00:00:00"
 */
NumUnit.getTimeDesc = function(time) {
    if (time <= 0)
        return 0;

    var allTime = new Date(time);
    var hh = allTime.getHours();
    var mm = allTime.getMinutes();
    var ss = allTime.getSeconds();

    var YY = allTime.getFullYear() + '-';
    var MM = (allTime.getMonth() + 1 < 10 ? '0' + (allTime.getMonth() + 1) : allTime.getMonth() + 1) + '-';
    var DD = (allTime.getDate() < 10 ? '0' + (allTime.getDate()) : allTime.getDate());

    hh = hh < 10 ? ("0" + hh) : hh;
    mm = mm < 10 ? ("0" + mm) : mm;
    ss = ss < 10 ? ("0" + ss) : ss;

    return YY + MM + DD + " " + hh + ":" + mm + ":" + ss;
};

/**
 *  给时间搓 获取时间  return "00-00 00:00:00"
 */
NumUnit.getTimeDesc2 = function(time) {
    if (time <= 0)
        return 0;

    var allTime = new Date(time);
    var hh = allTime.getHours();
    var mm = allTime.getMinutes();
    var ss = allTime.getSeconds();

    var MM = (allTime.getMonth() + 1 < 10 ? '0' + (allTime.getMonth() + 1) : allTime.getMonth() + 1) + '-';
    var DD = (allTime.getDate() < 10 ? '0' + (allTime.getDate()) : allTime.getDate());

    hh = hh < 10 ? ("0" + hh) : hh;
    mm = mm < 10 ? ("0" + mm) : mm;
    ss = ss < 10 ? ("0" + ss) : ss;

    return MM + DD + " " + hh + ":" + mm + ":" + ss;
};

/**
 *  给时间搓 获取时间  return "00:00:00"
 */
NumUnit.getHourAll = function(time) {
    if (time <= 0)
        return 0;

    var allTime = new Date(time);
    var hh = allTime.getHours();
    var mm = allTime.getMinutes();
    var ss = allTime.getSeconds();

    hh = hh < 10 ? ("0" + hh) : hh;
    mm = mm < 10 ? ("0" + mm) : mm;
    ss = ss < 10 ? ("0" + ss) : ss;

    return hh + ":" + mm + ":" + ss;
};

/**
 *  给时间搓 获取时间  return "00:00"
 */
NumUnit.getTimeAll = function(time) {
    if (time <= 0)
        return 0;

    var allTime = new Date(time);
    var hh = allTime.getHours();
    var mm = allTime.getMinutes();

    hh = hh < 10 ? ("0" + hh) : hh;
    mm = mm < 10 ? ("0" + mm) : mm;

    return hh + ":" + mm;
};

/**
 * 字符串开头匹配
 * @param str       要匹配的字符串
 * @param startStr  开头字符串
 * @returns {boolean}
 */
NumUnit.startWith = function(str, startStr) {
    var reg = new RegExp("^" + startStr);
    return reg.test(str);
};


/**
 * 通过角度 获取圆上的坐标
 * @param point 圆心
 * @param r     圆的半径
 * @param du    半径的旋转度数
 * @returns {cc.Point}
 */
NumUnit.getPointByDu = function(point, r, du) {
    var fDushu = du * Math.PI / 180.0;

    var x = (point.x + r * Math.cos(fDushu));
    var y = (point.y + r * Math.sin(fDushu));

    return cc.p(x, y);;
};

/**
 * Chống vạch ở mép ảnh của atlas không có khoảng đệm.
 * Atlas gốc (vd. main_scene) xếp các mảnh sát nhau; khi màn hình phóng to, lọc tuyến tính lấy lẫn nửa pixel
 * của mảnh bên cạnh nên hiện vạch tối 1px dọc mép khung ảnh. Thu mỗi khung vào 1px mỗi cạnh (đối xứng nên
 * tâm và vị trí giữ nguyên) và ghi đè vào spriteFrameCache trước khi tạo sprite/nút.
 *   sampleFrame: tên một khung thuộc atlas cần sửa (chỉ sửa khung dùng chung texture đó)
 *   names: danh sách tên khung (có hoặc không có '#')
 */
NumUnit._bleedFixed = {};
NumUnit.fixAtlasBleed = function(sampleFrame, names) {
    var cache = cc.spriteFrameCache;
    var sample = cache.getSpriteFrame(sampleFrame);
    if (!sample) return;
    var tex = sample.getTexture();
    for (var i = 0; i < names.length; i++) {
        var name = String(names[i]);
        if (name.charAt(0) === "#") name = name.substr(1);
        var f = cache.getSpriteFrame(name);
        if (!f || f.getTexture() !== tex) continue;
        var r = f.getRect();
        if (r.width <= 4 || r.height <= 4) continue;
        if (NumUnit._bleedFixed[name] === r.width) continue; // đã sửa (cache vẫn giữ khung đã thu)
        var nf = cc.SpriteFrame.create(tex, cc.rect(r.x + 1, r.y + 1, r.width - 2, r.height - 2), f.isRotated(),
            f.getOffset(), f.getOriginalSize());
        cache.addSpriteFrame(nf, name);
        NumUnit._bleedFixed[name] = r.width - 2;
    }
};

/**
 *  创建UIButton
 *  没有 addChild
 */
// NR: bật hiệu ứng nhấn cho 1 nút tạo bằng initButtonUI
NumUnit.nrPressFx = function(btn) { if (btn) btn._nrPressFx = true; return btn; };

NumUnit.initButtonUI = function(normal, selected, callback, targe, disabled) {
    if (disabled === undefined)
        disabled = "";

    var uiButton = ccui.Button.create();

    var texType = ccui.Widget.LOCAL_TEXTURE;
    if (normal[0] === "#")
    {
        texType = ccui.Widget.PLIST_TEXTURE;
        normal = normal.substr(1, normal.length - 1);
        selected = selected.substr(1, selected.length - 1);
        if (disabled.length > 0)
            disabled = disabled.substr(1, disabled.length - 1);
    }

    uiButton.loadTextures(normal, selected, disabled, texType);
    // NR: hiệu ứng nhấn (nhấn: nhỏ lại 90%, thả: về cỡ cũ, không nảy) CHỈ cho nút được bật riêng bằng NumUnit.nrPressFx(btn)
    // (gem, equip, skin, Mộc Nhân) — nút khác giữ nguyên như game gốc
    var nrDown = function(b) {
        if (!b._nrPressFx) return;
        if (b._nrBaseScale === undefined || !b._nrPressed) b._nrBaseScale = b.getScale();
        b._nrPressed = true;
        b.stopActionByTag(9071);
        var act = cc.scaleTo(0.06, b._nrBaseScale * 0.9); act.setTag(9071); b.runAction(act);
    };
    var nrUp = function(b) {
        if (!b._nrPressFx || !b._nrPressed) return;
        b._nrPressed = false;
        b.stopActionByTag(9071);
        var act = cc.scaleTo(0.06, b._nrBaseScale); act.setTag(9071); b.runAction(act);
    };

    var touchEvent = function(sender, type) {
        switch (type)
        {
            case ccui.Widget.TOUCH_BEGAN:
                nrDown(sender);
                break;
            case ccui.Widget.TOUCH_MOVED:
                break;
            case ccui.Widget.TOUCH_ENDED:
                nrUp(sender);
                callback.call(targe, sender);
                break;
            case ccui.Widget.TOUCH_CANCELED:
                nrUp(sender);
                break;
            default:
                break;
        }
    };

    uiButton.addTouchEventListener(touchEvent, targe);

    return uiButton;
};

/**
 * 关闭按钮
 * @param zz  层级
 */
NumUnit.initBtnClose = function(xx, yy, parent, callback, zz, targe) {
    if (targe === undefined)
        targe = parent;
    if (zz === undefined)
        zz = 0;

    var btn = new cc.MenuItemImage(UiRes.button_close_up, UiRes.button_close_down, function() {
        SoundManager.playEffect(res.sndBtnClose);
        callback.call(targe);
    }, targe);
    var menu = cc.Menu.create(btn);
    menu.setPosition(xx, yy);
    parent.addChild(menu, zz);

    return menu;
};

/**
 * 回退按钮
 * @param zz  层级
 */
NumUnit.initBtnBack = function(xx, yy, parent, callback, zz, targe) {
    if (targe === undefined)
        targe = parent;
    if (zz === undefined)
        zz = 0;

    var btn = new cc.MenuItemImage(UiRes.button_back_up, UiRes.button_back_down, function() {
        SoundManager.playEffect(res.sndBtnBack);
        callback.call(targe);
    }, targe);
    var menu = cc.Menu.create(btn);
    menu.setPosition(xx, yy);
    parent.addChild(menu, zz);
};

/**
 * 弹窗缓动效果
 * @param targe
 */
NumUnit.easeLayer = function(targe) {
    targe.scaleX = targe.scaleY = 0.7;
    var scale = cc.ScaleTo.create(0.3, 1);
    var ease = cc.EaseBackOut.create(scale);
    targe.runAction(ease);
};

/**
 * 一次动画效果
 * @param parent
 */
NumUnit.onEffectOnce = function(parent, xx, yy, res_skeleton, res_texture, res_name, callback, targe) {
    var effect = DragonBonesNode.create(res_skeleton, res_texture, res_name);
    if (effect)
    {
        effect.setPosition(xx, yy);
        if (parent instanceof ccui.Widget)
            parent.addNode(effect);
        else
            parent.addChild(effect);

        // 忍者动作还原
        var animationEnd = function(event) {
            if (effect.visible)
            {
                effect.visible = false;
                if (callback)
                    callback.call(targe);
            }
        };

        if (cc.sys.isNative)
        {
            var listener = cc.EventListenerCustom.create(dragonBones.events.AnimationEvent.LOOP_COMPLETE, animationEnd);
            effect.getEventDispatcher().addEventListenerWithSceneGraphPriority(listener, effect);
        } else
        {
            effect.addEventListener(dragonBones.events.AnimationEvent.LOOP_COMPLETE, animationEnd);
        }

        effect.gotoAndPlay("effect");
        juggler.add(effect);
    }

    return effect;
};

/**
 * 无限动画效果
 * @param parent
 */
NumUnit.onEffectforever = function(parent, xx, yy, res_skeleton, res_texture, res_name, zz) {
    var effect = DragonBonesNode.create(res_skeleton, res_texture, res_name);
    if (effect)
    {
        effect.setPosition(xx, yy);
        if (zz === undefined)
            zz = 0;
        if (parent instanceof ccui.Widget)
            parent.addNode(effect, zz);
        else
            parent.addChild(effect, zz);

        effect.gotoAndPlay("effect");
        juggler.add(effect);
    }

    return effect;
};

/**
 * 在其它时区，获取服务器时间
 * @param tt    时间搓
 * @returns {Date}
 */
NumUnit.getServerTimeByZone = function() {
    var serverTime = Cache.getServerTime() + Cache.timezoneOffset * 1000 + new Date().getTimezoneOffset() * 60000;
    return new Date(serverTime);
};

/**
 * 根据前缀获取序列帧
 * @param prefix
 * @returns {Array}
 */
NumUnit.getFramesByPrefix = function(prefix) {

    var i = 1;
    var frames = [];
    var frame = null;
    do
    {

        frame = cc.spriteFrameCache.getSpriteFrame(prefix + "_" + (i > 9 ? i : ("0" + i)) + ".png");
        if (frame)
        {
            frames.push(frame);
        } else
        {
            break;
        }

    } while (i++);

    if (frames.length > 0)
    {
        return frames;
    }
    else
    {
        //        cc.log("找不到前缀名为"+prefix+"的图片资源！");
        return null;
    }
};

/**
 * 获取icon图片
 * @param data
 * @returns {null}
 */
NumUnit.getIconImageByData = function(data, scale) {
    if (!data) return null;
    var img = null;
    if (data instanceof ConfigItem)
    {
        switch (data.item_type)
        {
            case ITEMTYPE_SOUL:
                img = NumUnit.initClippingImage(0, 0, "#head_" + data.icon_id + ".jpg", "#bag_hun_iconlevel_" + data.quality + ".png", UiRes.hun_mask);
                NumUnit.initImage(20, img.height - 20, UiRes.bag_icon_hun, img);
                break;
            case ITEMTYPE_CHIP:
                img = NumUnit.initClippingImage(0, 0, "#equip_" + data.icon_id + ".jpg", "#bag_hun_iconlevel_" + data.quality + ".png", UiRes.hun_mask);
                NumUnit.initImage(20, img.height - 20, UiRes.bag_icon_piece, img);
                break;
            default:
                img = NumUnit.initImageTwo(0, 0, "#item_" + data.icon_id + ".jpg", "#item_frame_" + data.quality + ".png");
                break;
        }
        return img;
    } else if (data instanceof ConfigEquip)
    {
        img = NumUnit.initImageTwo(0, 0, "#equip_" + data.img_id + ".jpg", "#item_frame_" + data.quality + ".png");
        return img;
    }
    if (scale && img)
    {
        img.setScale(scale);
    }

    return null;
};


NumUnit.getJsonData = function(fileName) {
    //    var filePath = cc.fileUtils.fullPathForFilename( fileName);
    //    var dataString = cc.fileUtils.getStringFromFile(filePath);
    //    return JSON.parse(dataString);

    var fileContent = cc.loader.getRes(fileName);
    return fileContent;
};

/**
 * 本场战斗攻防阵容是否包含指定 heroId
 */
NumUnit.hasHeroId = function(bm, heroId) {
    if (!bm || !bm.attackGroup || !bm.defenceGroup) return false;
    var units = bm.attackGroup.concat(bm.defenceGroup);
    for (var i = 0; i < units.length; i++)
    {
        var unit = units[i];
        if (unit && unit.hero && unit.hero.config && unit.hero.config.id == heroId)
            return true;
    }
    return false;
};

/**
 * 战斗所需人物和技能资源
 * @param bmlist
 * @returns {Array}
 */
NumUnit.prepareLoadingRes = function(bmlist) {
    var heros = [];
    for (var i in bmlist)
    {
        heros = heros.concat(bmlist[i].attackGroup);
        heros = heros.concat(bmlist[i].defenceGroup);
    }

    var heroIcons = [];
    var heroSkillEffects = [];


    // var m = testBattleData
    // for (i in m["agroup"])
    // {
    //     heroData = m["agroup"][i]
    //     if (heroData.heroQuality>=Hero.QUALITY_JUEXING) {
    //         heroIcons.push(heroData.heroId + 1)
    //     } else {
    //         heroIcons.push(heroData.heroId)
    //     }
    // }

    // if (m["dgroup"]) {
    //     for (i in m["dgroup"])
    //     {
    //         heroData = m["dgroup"][i]
    //         if (heroData.heroQuality>=Hero.QUALITY_JUEXING) {
    //             heroIcons.push(heroData.heroId + 1)
    //         } else {
    //             heroIcons.push(heroData.heroId)
    //         }
    //     }
    // } else
    // {
    //     var waveData = Config.chapter_npc[m.chapter_id][m.difficulty][m.wave]

    //     for (i in waveData)
    //     {
    //         heroData = waveData[i]
    //         if (heroData.hero_quality>=Hero.QUALITY_JUEXING) {
    //             heroIcons.push(heroData.hero_id + 1)
    //         } else {
    //             heroIcons.push(heroData.hero_id)
    //         }
    //     }
    // }

    // var heroSkillEffects = [1232];

    // for (i in heroIcons)
    // {
    //     var dd = Config.hero[Math.floor(heroIcons[i] / 10) * 10]
    //     if (dd == null) {
    //         continue
    //     }
    //     for (i = 1; i <= 5; ++i)
    //     {
    //         var k_s = "skill_id_" + i;
    //         var cfg = Config.skill[dd[k_s]]
    //         if (! cfg) {
    //             continue
    //         }

    //         if (cfg.getValByKey("var_1_effect") == SKILLEFFECT_CALL)
    //         {
    //             if (cfg.getValByKey("var_1_base") > 0 && heroIcons.indexOf(cfg.getValByKey("var_1_base")) < 0)
    //             {
    //                 heroIcons.push(cfg.getValByKey("var_1_base"));
    //             }
    //         }
    //         //不死之身特殊buff效果
    //         if (cfg.id == 20324 && heroSkillEffects.indexOf(1096) < 0)
    //         {
    //             heroSkillEffects.push(1096);
    //         }
    //         //佩恩死后复活技能
    //         if (cfg.id == 20384 && heroSkillEffects.indexOf(1158) < 0)
    //         {
    //             heroSkillEffects.push(1158);
    //         }
    //         //佩恩饿鬼道技能
    //         if (cfg.id == 20382 && heroSkillEffects.indexOf(2021) < 0)
    //         {
    //             heroSkillEffects.push(2021);
    //         }
    //         //猿飞土龙技能
    //         if (cfg.id == 20413)
    //         {
    //             if (heroSkillEffects.indexOf(1176) < 0)
    //             {
    //                 heroSkillEffects.push(1176);
    //             }
    //             if (heroSkillEffects.indexOf(2023) < 0)
    //             {
    //                 heroSkillEffects.push(2023);
    //             }
    //         }
    //         //秽土转生buff
    //         if (cfg.id == 20114 && heroSkillEffects.indexOf(1115) < 0)
    //         {
    //             heroSkillEffects.push(1115);
    //         }

    //         //木叶丸吐火技能
    //         if (cfg.id == 20423 && heroSkillEffects.indexOf(2022) < 0)
    //         {
    //             heroSkillEffects.push(2022);
    //         }

    //         //再不斩技能
    //         if (cfg.id == 20065 && heroSkillEffects.indexOf(1236) < 0)
    //         {
    //             heroSkillEffects.push(1236);
    //         }

    //         var skillEffectInfo = FightDataManager.instance().getSkillEffectInfo(cfg.id);
    //         if (!skillEffectInfo) continue;
    //         if (skillEffectInfo.fly_effect_id > 0 && skillEffectInfo.fly_type > 0 && heroSkillEffects.indexOf(skillEffectInfo.fly_effect_id) < 0)
    //         {
    //             heroSkillEffects.push(skillEffectInfo.fly_effect_id);
    //         }
    //         if (skillEffectInfo.hurt_id_1 > 0 && skillEffectInfo.hurt_type_1 > 0 && heroSkillEffects.indexOf(skillEffectInfo.hurt_id_1) < 0)
    //         {
    //             heroSkillEffects.push(skillEffectInfo.hurt_id_1);
    //         }
    //         if (skillEffectInfo.hurt_id_2 > 0 && skillEffectInfo.hurt_type_2 > 0 && heroSkillEffects.indexOf(skillEffectInfo.hurt_id_2) < 0)
    //         {
    //             heroSkillEffects.push(skillEffectInfo.hurt_id_2);
    //         }
    //         var buffEffectInfo = FightDataManager.instance().getBuffEffectInfo(cfg.id);
    //         if (buffEffectInfo && buffEffectInfo.type && buffEffectInfo.effect_id > 0 && heroSkillEffects.indexOf(buffEffectInfo.effect_id) < 0)
    //         {
    //             heroSkillEffects.push(buffEffectInfo.effect_id);
    //         }
    //     }
    // }

    if (typeof NrSkin !== "undefined") NrSkin.beginBattle(heros); // NR: hiệu ứng chiêu theo trang phục (SkinView.js)
    for (i in heros)
    {
        var heroIcon = Hero.getHeroModelId(heros[i].hero); // NR: hình theo trang phục
        if (heroIcons.indexOf(heroIcon) < 0)
        {
            heroIcons.push(heroIcon);
        }
        var skills = heros[i].hero.getSkills();
        for (var j in skills)
        {
            if (skills[j].status == 0)
            {
                if (skills[j].config.getValByKey("var_1_effect") == SKILLEFFECT_CALL)
                {
                    if (skills[j].config.getValByKey("var_1_base") > 0 && heroIcons.indexOf(skills[j].config.getValByKey("var_1_base")) < 0)
                    {
                        var heroId = skills[j].config.getValByKey("var_1_base")
                        var callhero = Config.hero[heroId]
                        heroIcons.push(callhero.icon);
                    }
                }
                //不死之身特殊buff效果
                if (skills[j].config.id == 20324 && heroSkillEffects.indexOf(1096) < 0)
                {
                    heroSkillEffects.push(1096);
                }
                //佩恩死后复活技能
                if (skills[j].config.id == 20384 && heroSkillEffects.indexOf(1158) < 0)
                {
                    heroSkillEffects.push(1158);
                }
                //佩恩饿鬼道技能
                if (skills[j].config.id == 20382 && heroSkillEffects.indexOf(2021) < 0)
                {
                    heroSkillEffects.push(2021);
                }
                //猿飞土龙技能
                if (skills[j].config.id == 20413)
                {
                    if (heroSkillEffects.indexOf(1176) < 0)
                    {
                        heroSkillEffects.push(1176);
                    }
                    if (heroSkillEffects.indexOf(2023) < 0)
                    {
                        heroSkillEffects.push(2023);
                    }
                }
                //秽土转生buff
                if (skills[j].config.id == 20114 && heroSkillEffects.indexOf(1115) < 0)
                {
                    heroSkillEffects.push(1115);
                }

                //木叶丸吐火技能
                if (skills[j].config.id == 20423 && heroSkillEffects.indexOf(2022) < 0)
                {
                    heroSkillEffects.push(2022);
                }

                //再不斩技能
                if (skills[j].config.id == 20065 && heroSkillEffects.indexOf(1236) < 0)
                {
                    heroSkillEffects.push(1236);
                }

                var skillEffectInfo = FightDataManager.instance().getSkillEffectInfo(skills[j].config.id);
                if (!skillEffectInfo) continue;
                if (skillEffectInfo.fly_effect_id > 0 && skillEffectInfo.fly_type > 0 && heroSkillEffects.indexOf(skillEffectInfo.fly_effect_id) < 0)
                {
                    heroSkillEffects.push(skillEffectInfo.fly_effect_id);
                }
                if (skillEffectInfo.hurt_id_1 > 0 && skillEffectInfo.hurt_type_1 > 0 && heroSkillEffects.indexOf(skillEffectInfo.hurt_id_1) < 0)
                {
                    heroSkillEffects.push(skillEffectInfo.hurt_id_1);
                }
                if (skillEffectInfo.hurt_id_2 > 0 && skillEffectInfo.hurt_type_2 > 0 && heroSkillEffects.indexOf(skillEffectInfo.hurt_id_2) < 0)
                {
                    heroSkillEffects.push(skillEffectInfo.hurt_id_2);
                }
                var buffEffectInfo = FightDataManager.instance().getBuffEffectInfo(skills[j].config.id);
                if (buffEffectInfo && buffEffectInfo.type && buffEffectInfo.effect_id > 0 && heroSkillEffects.indexOf(buffEffectInfo.effect_id) < 0)
                {
                    heroSkillEffects.push(buffEffectInfo.effect_id);
                }
            }
        }

        var tacticSkills = heros[i].hero.getTacticSkills();
        if (tacticSkills)
        {
            for (var j in tacticSkills)
            {
                for (var index = 1; index <=3; ++index)
                {
                    if (tacticSkills[j].cfg.getValByKey("var_"+index+"_effect") == SKILLEFFECT_CALL)
                    {
                        if (tacticSkills[j].cfg.getValByKey("var_"+index+"_base") > 0 && heroIcons.indexOf(tacticSkills[j].cfg.getValByKey("var_"+index+"_base")) < 0)
                        {
                            var heroId = tacticSkills[j].cfg.getValByKey("var_"+index+"_base")
                            var callhero = Config.hero[heroId]
                            heroIcons.push(callhero.icon);
                        }
                    }
                }
            }
        }
    }

    var loadRes = [];
    for (i in heroIcons)
    {
        loadRes.push("res/character/texture_" + heroIcons[i] + ".json");
        loadRes.push("res/character/texture_" + heroIcons[i] + ".png");
        loadRes.push("res/character/skeleton_" + heroIcons[i] + ".json");
    }
    if (typeof NrSkin !== "undefined")
    {
        for (i = heroSkillEffects.length - 1; i >= 0; i--)
            heroSkillEffects[i] = NrSkin.fxId(heroSkillEffects[i]);
    }
    for (i in heroSkillEffects)
    {
        loadRes.push("res/character/texture_effect_" + heroSkillEffects[i] + ".json");
        loadRes.push("res/character/texture_effect_" + heroSkillEffects[i] + ".png");
        loadRes.push("res/character/skeleton_effect_" + heroSkillEffects[i] + ".json");
    }

    return loadRes;
};

/**
 * 替换emoji表情符号
 * @param text
 */
NumUnit.replaceEmojiCharacter = function(text) {

    // Split on surrogate pairs, and preserve the surrogates; this will give
    // you an array that alternates between BMP text and a single surrogate
    // pair: [text, emoji, text, emoji, text...]
    var chunks = text.split(/([\uD800-\uDBFF][\uDC00-\uDFFF])/);

    // A DocumentFragment is a DOM tree that can be manipulated freely without
    // causing a reflow, so it's more performant for heavy tree-building and a
    // good habit to get into
    var rValue = "";

    for (var i = 0, l = chunks.length; i < l; i++)
    {
        if (i % 2 == 0)
        {
            // Even-numbered chunks are plain text
            rValue += chunks[i];
        }
        else
        {
            // Odd-numbered chunks are surrogate pairs
            // We have TWO characters, but we want one codepoint; this is how
            // you decode UTF-16  :(
            var pair = chunks[i];
            var codepoint = (
                0x10000
                | ((pair.charCodeAt(0) - 0xD800) << 10)
                | (pair.charCodeAt(1) - 0xDC00)
            );
            var hex = codepoint.toString(16);  // now it's in hex
            rValue += "?";
        }
    }
    //去除回车和换行
    rValue = rValue.replace(/[\r\n]/g, "");
    return rValue;
};

/**
 * 将阿拉伯数字转为中文字符
 * @param num
 * @returns {*}
 */
NumUnit.numToCharacter = function(num) {
    if (num <= 0 || num > 9)
    {
        return "";
    }
    return LANSTR["num_0" + num];
};

/**
 * 数字转为星期计数
 * @param num
 * @returns {*}
 */
NumUnit.numToWeek = function(num) {
    if (num <= 0 || num > 7)
    {
        return "";
    }
    return LANSTR["week_0" + num];
};


/**
 * 获取单位字符 "元"
 * @returns {string}
 */
NumUnit.getYuanStr = function() {
    if (Cache.currentSdkName == "gv" || Cache.currentSdkName == "2funfun" || Cache.currentSdkName == "2funfun_two"
        || Cache.currentSdkName == "ios_2funfun" || Cache.currentSdkName == "fun_en" || Cache.currentSdkName == "2funfun_ad"
        || Cache.currentSdkName == "ufo" || Cache.currentSdkName == "ufo_ios")
    {
        return "$";
    } else if (Cache.currentSdkName == "gv_thailand")
    {
        return "ดอลลาร์";
    } else if (Cache.currentSdkName == "vietnam" || Cache.currentSdkName == "vietnamios")
    {
        return "$";
    }
    return "$";
};

/**
 * 获取元件绝对位置
 * @param view
 * @returns {*}
 */
NumUnit.getRealPosintionInScreen = function(view) {
    if (view == null)
    {
        return null;
    }
    var rtn = { x: 0, y: 0 };
    //
    //    while(view!=null){
    //        rtn.x += view.x;
    //        rtn.y += view.y;
    //        view = view.getParent();
    //    }

    return view.convertToWorldSpace(view.getPosition());
};

NumUnit.getLevelPart = function(lv)
{
    return lv
};

NumUnit.getLevelPartStr = function(lv)
{
    var level = NumUnit.getLevelPart(lv)
    if(level == 60)
        return "60~70";
    else
        return level + "~" + (level + 9)
};

NumUnit.getBamenSprite = function(lv){
    var index = Math.ceil(lv/25)
    var sprite = "#bamen_icon_"+index+".png"
    return sprite
};

NumUnit.getBamenAddSpeed = function(lv){
    var speed = 0
    if(Config.bamen){
        for(var i = 1; i <= lv; i++)
        {
            var bamenData = Config.bamen[i]
            if(bamenData)
            {
                speed += bamenData.speed;
            }
        }
    }

    return Math.floor(speed*100) /100
};


/**
* 获取 数字表示的字符串
**/
NumUnit.getNumberStr = function(num){
    if(num <= 99999)
    {
        return num
    }
    else if(num <= 9999999)
    {
        return Math.floor(num / 1000) + "k"
    }
    else if(num <= 9999999999)
    {
        return Math.floor(num / 1000000) + "M"
    }
    else
    {
        return Math.floor(num / 1000000000) + "G"
    }

};

// Khung (item_type 10) chỉ có ảnh "item_<icon>.png", còn các bảng phần thưởng (thư, giftcode, hòm...) vẽ vật phẩm
// bằng "item_<icon>.jpg". Mỗi lần nạp tập ảnh, đăng ký thêm tên .jpg trỏ tới ảnh .png của khung để màn nào cũng hiện được.
NumUnit.aliasFrameIcons = function() {
    if (typeof Config === "undefined" || !Config.item || typeof ITEMTYPE_HEADFRAME === "undefined") return;
    var cache = cc.spriteFrameCache;
    for (var id in Config.item) {
        var it = Config.item[id];
        if (!it || it.item_type != ITEMTYPE_HEADFRAME) continue;
        var jpg = "item_" + it.icon_id + ".jpg";
        if (cache.getSpriteFrame(jpg)) continue;
        var png = cache.getSpriteFrame("item_" + it.icon_id + ".png");
        if (png) cache.addSpriteFrame(png, jpg);
    }
};
(function() {
    var cache = cc.spriteFrameCache;
    if (!cache || cache._nrFrameAlias) return;
    cache._nrFrameAlias = true;
    var add = cache.addSpriteFrames;
    cache.addSpriteFrames = function() {
        var r = add.apply(cache, arguments);
        try { NumUnit.aliasFrameIcons(); } catch (e) { cc.log("aliasFrameIcons: " + e); }
        return r;
    };
})();

// ===== NR: tìm ninja theo tên (dùng chung cho danh sách Ninja và các màn chọn đội hình) =====
// bỏ dấu tiếng Việt, không phân biệt hoa thường, bỏ khoảng trắng / gạch
function NR_fold(s) {
    s = String(s || "").toLowerCase();
    var map = { a: /[àáạảãâầấậẩẫăằắặẳẵ]/g, e: /[èéẹẻẽêềếệểễ]/g, i: /[ìíịỉĩ]/g, o: /[òóọỏõôồốộổỗơờớợởỡ]/g,
                u: /[ùúụủũưừứựửữ]/g, y: /[ỳýỵỷỹ]/g, d: /đ/g };
    for (var k in map) s = s.replace(map[k], k);
    return s.replace(/[\s\-_.]+/g, "");
}
// obj: Hero (có config) hoặc bảng cấu hình tướng (có name); q rỗng = khớp hết
function NR_heroMatch(obj, q) {
    if (!q) return true;
    if (!obj) return false;
    var name = obj.config ? (obj.config.name || "") : (obj.name || (obj.hero && obj.hero.name) || "");
    return NR_fold(name).indexOf(NR_fold(q)) >= 0;
}
// ô tìm kiếm theo phong cách game: khung res/nr_tool/search_frame.png (xanh đậm viền xanh ngọc), kính lúp, nút xoá
function NR_createSearchBox(W, H, onChange) {
    var holder = new cc.Node();
    var fTex = cc.textureCache.addImage("res/nr_tool/search_frame.png");
    var frame = fTex ? new cc.Scale9Sprite(new cc.SpriteFrame(fTex, cc.rect(0, 0, 64, 48)), cc.rect(14, 14, 36, 20))
                     : cc.Scale9Sprite.createWithSpriteFrameName("chat_text_frame.png", cc.rect(15, 15, 10, 10));
    frame.setContentSize(cc.size(W, H));
    holder.addChild(frame, 0);
    var iconTex = cc.textureCache.addImage("res/nr_tool/search_icon.png");
    if (iconTex) {
        var icon = new cc.Sprite(iconTex);
        icon.setScale(H / 58);
        icon.setPosition(-W / 2 + H * 0.56, 0);
        holder.addChild(icon, 2);
    }
    var bw = W - H * 2.1;
    var box = cc.EditBox.create(cc.size(bw, H - 10), cc.Scale9Sprite.create(res.Touming_png));
    box.setPosition(-W / 2 + H * 1.05 + bw / 2, 0);
    box.setMaxLength(20);
    box.setFont(font.font_name, Math.round(H * 0.5));
    box.setFontColor(cc.color(255, 255, 255));
    box.setPlaceHolder(LANSTR.nr_search_ninja || "Tìm ninja...");
    if (box.setPlaceholderFontColor) box.setPlaceholderFontColor(cc.color(150, 190, 220));
    if (box.setPlaceholderFont) box.setPlaceholderFont(font.font_name, Math.round(H * 0.46));
    if (box.setReturnType) box.setReturnType(cc.KEYBOARD_RETURNTYPE_SEARCH);
    holder.addChild(box, 1);
    var clr = new cc.MenuItemImage(UiRes.button_close_up, UiRes.button_close_down, function() {
        box.setString("");
        apply("");
    });
    clr.setScale(H / 120);
    clr.setPosition(W / 2 - H * 0.52, 0);
    clr.setVisible(false);
    var m = cc.Menu.create(clr);
    m.setPosition(0, 0);
    holder.addChild(m, 3);
    var last = "";
    var apply = function(text) {
        text = String(text || "").replace(/^\s+|\s+$/g, "");
        clr.setVisible(text.length > 0);
        if (text == last) return;
        last = text;
        onChange(text);
    };
    holder._nrDelegate = {
        editBoxTextChanged: function(sender, text) { apply(text); },
        editBoxEditingDidEnd: function(sender) { apply(sender.getString()); },
        editBoxReturn: function(sender) { apply(sender.getString()); },
        editBoxEditingDidBegin: function(sender) {}
    };
    box.setDelegate(holder._nrDelegate);
    holder._nrBox = box;
    holder._nrPreset = function(text) { // đặt sẵn chữ (dựng lại ô) mà không lọc lại
        box.setString(text);
        last = text;
        clr.setVisible(text.length > 0);
    };
    return holder;
}
// gắn ô tìm kiếm lên đầu lưới tướng của màn chọn đội: hạ chiều cao vùng cuộn sv (giữ đáy), đặt ô tìm vào khoảng trống
// phía trên; gõ -> view._nrSearch = chuỗi, gọi lại view[refresh]() (hàm dựng lưới đã lọc bằng NR_heroMatch).
// Gọi lại được nhiều lần (màn tạo lại vùng cuộn mỗi lần dựng lưới): chỉ hạ chiều cao vùng cuộn mới, ô tìm giữ nguyên.
function NR_embedSearch(view, sv, refresh) {
    if (!view || !sv || !sv.getParent()) return;
    var H = 36, PAD = 4;
    var ap = sv.getAnchorPoint(), w = sv.width, h = sv.height;
    var bottom = sv.y - ap.y * h, left = sv.x - ap.x * w;
    if (view._nrSvH0 === undefined) view._nrSvH0 = h;      // chiều cao gốc (màn tạo lại vùng cuộn: lần nào cũng = gốc)
    var top0 = bottom + view._nrSvH0;
    // lề sẵn có giữa mép trên lưới và viền trong của bảng nền (view.bg / view._bg, cùng hệ toạ độ với vùng cuộn)
    var margin = 0, panel = view.bg || view._bg;
    if (panel && panel.getParent && panel.getParent() === sv.getParent() && panel.height) {
        var pap = panel.getAnchorPoint ? panel.getAnchorPoint() : cc.p(0.5, 0.5);
        var innerTop = panel.y + panel.height * (1 - pap.y) * (panel.scaleY || 1) - 18;
        margin = Math.max(0, innerTop - top0);
    }
    // NR (user 25/11/2026): phía trên lưới có hàng đội hình / thông tin đối thủ (màn chọn đội liên server, Lôi Đài...) thì ô tìm
    // không được đè lên: chỗ trống chỉ tới mép dưới của phần đó; thiếu thì hạ lưới
    var lim = Math.min(NR_aboveLimit(view, sv, top0), view._nrLimit || 1e9);
    margin = Math.max(0, Math.min(margin, lim - top0 - 2));
    var need = H + PAD * 2;
    var cut = Math.max(0, Math.ceil(need - margin));       // chỉ lấn vào lưới phần thiếu
    var nh = view._nrSvH0 - cut;
    if (Math.abs(h - nh) > 0.5) {
        sv.setSize(cc.size(w, nh));
        sv.y = bottom + ap.y * nh;
    }
    view._nrSearchY = bottom + nh + PAD + H / 2;
    view._nrSearchSv = sv; // màn tạo lại vùng cuộn: luôn đo theo vùng cuộn mới nhất
    // màn dựng lại lưới (đổi tab đội, chọn tướng...) khi đang lọc tại chỗ: lưới mới đủ ô -> lọc lại ngay khung hình kế tiếp (trước
    // khi vẽ, ô được thêm ngay sau lệnh này trong cùng hàm dựng)
    if (view._nrInPlace && view._nrQuery)
        sv.scheduleOnce(function() { NR_filterInPlace(sv, view._nrQuery); }, 0);
    if (view._nrSearchHolder && view._nrSearchHolder.getParent()) {
        view._nrSearchHolder.y = view._nrSearchY;
        return;
    }
    if (view._nrSearch === undefined) view._nrSearch = "";
    // lúc đầu lưới chưa dựng: tạm rộng như cũ, dựng xong thì kéo cho ngang mép trái / phải hàng tướng (NR_alignSearch)
    NR_placeSearch(view, sv, left, Math.min(400, Math.round(w * 0.58)), refresh);
    NR_recheckAbove(view, refresh);
    var tries = 0, holder0 = view._nrSearchHolder;
    var tick = function() {
        if (view._nrSearchAligned || !view._nrSearchHolder || !view._nrSearchHolder.getParent()) return;
        var cur = view._nrSearchSv;
        if ((cur && cur.getParent() && NR_alignSearch(view, cur, refresh)) || ++tries >= 25) return;
        view._nrSearchHolder.runAction(cc.sequence(cc.delayTime(0.2), cc.callFunc(tick)));
    };
    holder0.runAction(cc.sequence(cc.delayTime(0), cc.callFunc(tick)));
}
// mép dưới thấp nhất của các nút cùng cha nằm hẳn phía trên lưới và chồng theo chiều ngang (hàng đội hình, thông tin đối thủ...);
// bỏ qua vùng cuộn, bảng nền, ô tìm, nút vô hình / quá nhỏ. Không có thì 1e9.
function NR_aboveLimit(view, sv, top0) {
    var parent = sv.getParent(), panel = view.bg || view._bg, holder = view._nrSearchHolder;
    if (!parent) return 1e9;
    var ap = sv.getAnchorPoint(), l = sv.x - ap.x * sv.width, r = l + sv.width;
    var lim = 1e9, kids = parent.getChildren();
    for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k === sv || k === panel || k === holder || !k.isVisible || !k.isVisible() || !k.getBoundingBox) continue;
        var bb = k.getBoundingBox();
        if (bb.width < 40 || bb.height < 20) continue;
        if (bb.x + bb.width <= l || bb.x >= r) continue;
        if (bb.y >= top0 - 4 && bb.y < lim) lim = bb.y;
    }
    return lim;
}
// màn thường dựng hàng đội hình SAU khi gắn ô tìm: khung hình kế tiếp đo lại, ô tìm đè lên thì ghi giới hạn và dựng lại lưới một
// lần (NR_embedSearch hạ lưới theo giới hạn mới)
function NR_recheckAbove(view, refresh) {
    var holder = view._nrSearchHolder;
    if (!holder || view._nrLimitChecked) return;
    view._nrLimitChecked = true;
    holder.runAction(cc.sequence(cc.delayTime(0), cc.callFunc(function() {
        var sv = view._nrSearchSv;
        if (!sv || !sv.getParent() || !view._nrSearchHolder || !view._nrSearchHolder.getParent()) return;
        var ap = sv.getAnchorPoint(), top0 = sv.y - ap.y * sv.height + view._nrSvH0;
        var lim = NR_aboveLimit(view, sv, top0);
        if (lim < view._nrSearchY + 18 + 2 && typeof view[refresh] === "function") {
            view._nrLimit = lim;
            view[refresh]();
        }
    })));
}
// ninja của một ô trong lưới chọn đội (các lớp ô giữ ở _hero / _data...): Hero (config.name) hoặc bản ghi có name; không có: null
function NR_itemHero(it) {
    var keys = ["_hero", "_data", "hero", "data", "_obj", "obj"];
    for (var i = 0; i < keys.length; i++) {
        var v = it[keys[i]];
        if (v && typeof v === "object" && ((v.config && v.config.name) || v.name || (v.hero && v.hero.name)))
            return v;
    }
    return null;
}
// NR (26/11/2026, user: "giữ nguyên các ô, chỉ ẩn/hiện và xếp lại"): lọc lưới ninja TẠI CHỖ, không dựng lại cả lưới mỗi phím gõ.
// Lần đầu (lưới vừa dựng, đủ ô) ghi vị trí gốc các ô theo thứ tự đọc (trên xuống, trái sang); mỗi lần lọc: ô khớp lần lượt vào
// các vị trí gốc đầu tiên, ô không khớp ẩn, vùng cuộn co theo số ô còn lại. Ô không nhận ra ninja thì luôn hiện (giữ chỗ).
// Trả false nếu không làm được (chưa có ô / không nhận ra ninja nào) -> người gọi lọc kiểu cũ.
function NR_filterInPlace(sv, q) {
    if (!sv || !sv.getParent || !sv.getParent()) return false;
    if (!sv._nrSlots) {
        if (!q) return true;
        var kids = sv.getChildren(), H0 = sv.getInnerContainerSize().height, items = [], known = 0;
        for (var i = 0; i < kids.length; i++) {
            if (!kids[i].isVisible()) continue;
            var hero = NR_itemHero(kids[i]);
            if (hero) known++;
            items.push({ node: kids[i], hero: hero, x: kids[i].x, top: H0 - kids[i].y });
        }
        if (!known) return false;
        items.sort(function(a, b) { return Math.abs(a.top - b.top) > 2 ? a.top - b.top : a.x - b.x; });
        sv._nrSlots = items.map(function(it) { return { x: it.x, top: it.top }; });
        sv._nrItems = items;
    }
    var list = sv._nrItems, slots = sv._nrSlots, shown = [];
    for (var j = 0; j < list.length; j++) {
        var ok = !list[j].hero || NR_heroMatch(list[j].hero, q);
        list[j].node.setVisible(ok);
        if (ok) shown.push(list[j]);
    }
    var vh = sv.getContentSize().height, W = sv.getInnerContainerSize().width;
    var H = shown.length ? Math.max(vh, slots[shown.length - 1].top + slots[0].top) : vh;
    sv.setInnerContainerSize(cc.size(W, H));
    for (var k = 0; k < shown.length; k++) {
        shown[k].node.x = slots[k].x;
        shown[k].node.y = H - slots[k].top;
    }
    if (sv.jumpToTop) sv.jumpToTop();
    return true;
}
// đặt (hoặc dựng lại với bề ngang mới) ô tìm: mép trái tại x0, rộng W, giữ chữ đang gõ
function NR_placeSearch(view, sv, x0, W, refresh) {
    var old = view._nrSearchHolder, H = 36;
    var holder = NR_createSearchBox(W, H, function(q) {
        view._nrQuery = q;
        // lọc tại chỗ trên lưới đang có (lưới dựng đủ ô vì _nrSearch giữ rỗng); màn không nhận ra ninja trong ô: kiểu cũ (dựng lại)
        if (!view._nrOldFilter && NR_filterInPlace(view._nrSearchSv || sv, q)) {
            view._nrInPlace = true;
            view._nrSearch = "";
            return;
        }
        view._nrOldFilter = true;
        view._nrSearch = q;
        if (typeof view[refresh] === "function") view[refresh]();
    });
    holder.setPosition(x0 + W / 2, view._nrSearchY);
    var preset = view._nrQuery !== undefined ? view._nrQuery : view._nrSearch;
    if (preset) holder._nrPreset(preset);
    sv.getParent().addChild(holder, (sv.getLocalZOrder() || 0) + 5);
    if (old && old.getParent()) old.removeFromParent(true);
    view._nrSearchHolder = holder;
}
// khung hình thấy được của một ô tướng (cả viền tràn ra ngoài khung 100x100), theo toạ độ của parent vùng cuộn
function NR_visibleRect(node, space, out, depth) {
    if (!node.isVisible()) return;
    var cs = node.getContentSize();
    // chỉ khung ô / ảnh tướng (>= 90): bỏ dấu tick "đã chọn", chữ hệ, huy hiệu nhỏ lồi ra mép (user 23/11: ô tìm dài quá mép phải)
    if (cs.width >= 90 && cs.height >= 90) {
        var a = space.convertToNodeSpace(node.convertToWorldSpace(cc.p(0, 0)));
        var b = space.convertToNodeSpace(node.convertToWorldSpace(cc.p(cs.width, cs.height)));
        out.l = Math.min(out.l, a.x, b.x);
        out.r = Math.max(out.r, a.x, b.x);
    }
    if (depth <= 0) return;
    var ch = node.getChildren();
    for (var i = 0; i < ch.length; i++) NR_visibleRect(ch[i], space, out, depth - 1);
}
// kéo ô tìm cho ngang mép trái của ô tướng đầu hàng và mép phải của ô cuối hàng; chưa có ô nào thì trả false (thử lại sau)
function NR_alignSearch(view, sv, refresh) {
    var items = sv.getChildren(), space = sv.getParent(), out = { l: 1e9, r: -1e9 }, n = 0;
    for (var i = 0; i < items.length; i++) {
        if (!items[i].isVisible()) continue;
        NR_visibleRect(items[i], space, out, 3);
        n++;
    }
    if (!n || out.r <= out.l) return false;
    var ap = sv.getAnchorPoint(), cx = sv.x - ap.x * sv.width + sv.width / 2;
    if (n < 5) { // chưa đủ một hàng: lưới căn giữa vùng cuộn -> lấy đối xứng qua giữa
        var half = Math.max(cx - out.l, out.r - cx);
        out.l = cx - half;
        out.r = cx + half;
    }
    var W = Math.round(out.r - out.l);
    if (W < 200) return false;
    view._nrSearchAligned = true;
    NR_placeSearch(view, sv, out.l, W, refresh);
    return true;
}

// NR: copy chữ vào clipboard. Android: lớp Java NrClip (classes2.dex viết tay chèn vào APK lúc build — tools/nrclip/make_dex.py).
// Bản cài cũ (chỉ nhận cập nhật nóng, không có NrClip), iOS, trình duyệt: hiện mã trong thông báo để tự nhập.
var NrClip = {
    _CLS: "org/cocos2dx/javascript/NrClip",
    supported: function() {
        if (NrClip._ok === undefined) {
            NrClip._ok = false;
            try {
                // CHỈ gọi Java khi APK có file đánh dấu assets/nr_native_clip (build_apk.py thêm cùng classes2.dex): APK cũ
                // không có lớp NrClip, gọi jsb.reflection vào lớp không tồn tại làm VĂNG game (prod 23/11) -> hiện mã để tự nhập
                if (cc.sys.isNative && cc.sys.os === cc.sys.OS_ANDROID && typeof jsb !== "undefined" && jsb.reflection &&
                    jsb.fileUtils && jsb.fileUtils.isFileExist("nr_native_clip"))
                    NrClip._ok = jsb.reflection.callStaticMethod(NrClip._CLS, "ok", "()Z") === true;
            } catch (e) {}
        }
        return NrClip._ok;
    },
    copy: function(text) {
        text = String(text || "");
        if (!text)
            return false;
        if (NrClip.supported()) {
            try {
                jsb.reflection.callStaticMethod(NrClip._CLS, "copy", "(Ljava/lang/String;)V", text);
                NumUnit.prompts(cc.formatStr(NR_T("Đã sao chép: %s"), text));
                return true;
            } catch (e) {}
        }
        NumUnit.prompts(cc.formatStr(NR_T("Mã: %s - bản cài này chưa hỗ trợ sao chép, hãy tải bản mới"), text));
        return false;
    }
};

// NR: nút hàng trên màn chính (Nạp, Điểm danh, Hoạt động, MEDAL, XMAS, Top Nạp, Hộp quà) cùng một kiểu: ảnh 100x100 theo ngôn
// ngữ res/nr_topicons/<lang>/<tên>.png (tools/make_top_icons.py: hình gpt-image + chữ vàng viền nâu), cùng tỉ lệ SCALE.
// NR: Tranh Bá độ khó 4 "Ác Mộng" — ảnh res/nr_nightmare (tools/make_nightmare_art.py): ấn btn_nightmare.png (chung) và chữ
// <ngôn ngữ>/difficult_4.png, đăng ký thành khung "crusade_difficult_4.png" để code cũ dùng "#crusade_difficult_" + độ khó.
var NrNightmare = {
    LANGS: { vn: 1, en: 1, zh: 1, tw: 1, th: 1, "in": 1 },
    ICON: "res/nr_nightmare/btn_nightmare.png",
    ensureFrames: function() {
        if (cc.spriteFrameCache.getSpriteFrame("crusade_difficult_4.png"))
            return;
        var lang = (typeof languagePack !== "undefined" && NrNightmare.LANGS[languagePack]) ? languagePack : "vn";
        var tex = cc.textureCache.addImage("res/nr_nightmare/" + lang + "/difficult_4.png");
        if (!tex)
            return;
        var sz = tex.getContentSize();
        cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, sz.width, sz.height)), "crusade_difficult_4.png");
    }
};

var NrTopIcon = {
    SCALE: 0.72, // user 23/11: thu nhỏ (0.92 -> 0.8 -> 0.72)
    GAP: 78,     // khoảng cách 2 nút cạnh nhau trên hàng (trước 105; MainScene, Top Nạp, Hộp quà)
    // chấm đỏ: con của chính nút, MỌI nút cùng một chỗ so với tâm (lệch MARK_D điểm màn hình lên trên + sang phải — chạm góc
    // trên-phải phần hình), cùng cỡ; đi theo nút khi rung / phập phồng. Mặc định ẩn. placeMark: đặt lại khi nút đổi scale.
    MARK_D: 23,
    // XEM THỬ: true = mọi nút hàng trên hiện chấm đỏ ở đúng vị trí thật (đã cho user xem 23/11, giữ false)
    PREVIEW_DOTS: false,
    preview: function(item) {
        if (!NrTopIcon.PREVIEW_DOTS || !item || item._nrPreviewDot) return;
        item._nrPreviewDot = NumUnit.initImage(0, 0, UiRes.icon_red, item, 11);
        NrTopIcon.placeMark(item._nrPreviewDot);
    },
    attachMark: function(item) {
        var m = NumUnit.initImage(0, 0, UiRes.icon_red, item, 10);
        NrTopIcon.placeMark(m);
        m.setVisible(false);
        return m;
    },
    placeMark: function(m) {
        var item = m && m.getParent();
        if (!item) return;
        var s = item.getScale() || 1, cs = item.getContentSize();
        m.setScale(1 / s);
        m.setPosition(cs.width / 2 + NrTopIcon.MARK_D / s, cs.height / 2 + NrTopIcon.MARK_D / s);
    },
    LANGS: { vn: 1, en: 1, zh: 1, tw: 1, th: 1, "in": 1 },
    sprite: function(name, pressed) {
        var lang = (typeof languagePack !== "undefined" && NrTopIcon.LANGS[languagePack]) ? languagePack : "vn";
        var sp = cc.Sprite.create("res/nr_topicons/" + lang + "/" + name + ".png");
        if (sp && pressed)
            sp.setColor(cc.color(200, 200, 200));
        return sp;
    },
    item: function(name, callback, target) {
        var it = new cc.MenuItemSprite(NrTopIcon.sprite(name), NrTopIcon.sprite(name, true), callback, target);
        it.setScale(NrTopIcon.SCALE);
        NrTopIcon.preview(it);
        return it;
    },
    // ô 100x100 chứa ảnh (cùng cỡ hiển thị với item) cho nút tự dựng (Top Nạp, Hộp quà)
    box: function(name, pressed) {
        var box = new cc.Sprite();
        box.setContentSize(cc.size(100, 100));
        var img = NrTopIcon.sprite(name, pressed);
        if (img) {
            img.setScale(NrTopIcon.SCALE);
            img.setPosition(50, 50);
            box.addChild(img);
        }
        box.setCascadeColorEnabled(true);
        return box;
    }
};

NumUnit.nrSideTag = function(parent, x, y, mine) {
    var icon = NumUnit.initImage(x, y, mine ? "res/nr_side_atk.png" : "res/nr_side_def.png", parent);
    icon.setScale(1.15);
    NumUnit.initLabel(x + 22, y, parent, 26, mine ? "Tấn công" : "Phòng thủ", mine ? cc.color(255, 190, 90) : cc.color(130, 215, 255), null, 0, 0, 0);
    return icon;
};
