// Bản Hồi Ức Ninja (HUN). ES5, nạp ở main.js trước mọi file khác của game.
// overlay(): nạp đè dữ liệu theo HUN (nrdata/hun_overlay.json, tạo bởi offline/hun/apply_hun.py) lên ConfigData gốc
// (đã mã hoá) của app ngay sau khi app đọc xong. Mỗi bảng: { id: { cột: giá trị } }; id chưa có thì thêm nguyên dòng.
// Khắc hệ, Duyên và các bị động riêng nằm trong code trận chép từ HUN (offline/hun/client/).
var NrHun = {
    overlay: function(alldata) {
        NrHun.crossGoods(alldata);
        try {
            var txt = jsb.fileUtils.getStringFromFile("nrdata/hun_overlay.json");
            if (!txt) return;
            var ov = JSON.parse(txt);
            for (var name in ov) {
                if (name.charAt(0) == "+") {
                    NrHun._append(alldata, name.substring(1), ov[name]);
                    continue;
                }
                if (!alldata[name]) alldata[name] = [];
                NrHun._apply(alldata[name], ov[name]);
            }
        } catch (e) {
            cc.log("[NrHun] không nạp được hun_overlay.json: " + e);
        }
    },

    // Giá mua lượt 3v3 / 5v5 / Solo liên server (CrossShadowView đọc goods2 15101/15201/15301): như 7v7 (15001), khớp server/config.js
    crossGoods: function(alldata) {
        var rows = alldata.goods2 || [], base = [], have = {}, ids = [15101, 15201, 15301];
        for (var i = 0; i < rows.length; i++) {
            have[rows[i].id] = true;
            if (rows[i].id == 15001) base.push(rows[i]);
        }
        for (var j = 0; j < ids.length; j++) {
            for (var n = 0; !have[ids[j]] && n < base.length; n++) {
                var copy = {};
                for (var k in base[n]) copy[k] = base[n][k];
                copy.id = ids[j];
                rows.push(copy);
            }
        }
    },

    // Bảng không có cột id (khoá "+tên bảng", tạo bởi tools/add_kawaki.py): thêm nguyên dòng vào cuối, Config.js đọc sau thì đè dòng trước.
    _append: function(alldata, name, add) {
        var rows = alldata[name] = alldata[name] || [];
        for (var i = 0; i < add.length; i++) rows.push(add[i]);
    },

    _apply: function(rows, changes) {
        var byId = {};
        for (var i = 0; i < rows.length; i++) byId[rows[i].id] = rows[i];
        for (var id in changes) {
            var c = changes[id], row = byId[id];
            if (row) {
                for (var k in c) row[k] = c[k];
            } else if (c.id !== undefined) {
                var copy = {};
                for (var k2 in c) copy[k2] = c[k2];
                rows.push(copy);
            }
        }
    }
};
