/**
 * Created by Administrator on 2014/5/19.
 *
 * "伙伴"主界面
 */

// NR: ảnh rời res/nr_tool/<name>.png -> sprite frame "#nr_<name>.png" (null nếu không có ảnh)
function NR_sideBtnFrame(name) {
    var fr = "nr_" + name + ".png";
    if (!cc.spriteFrameCache.getSpriteFrame(fr)) {
        var tex = cc.textureCache.addImage("res/nr_tool/" + name + ".png");
        if (!tex) return null;
        var sz = tex.getContentSize();
        cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, sz.width, sz.height)), fr);
    }
    return "#" + fr;
}

// NR: thu nhỏ nhãn cho vừa bề rộng tối đa (giữ nguyên nếu đã vừa)
function NR_fitLabel(lb, maxW) {
    if (!lb) return;
    lb.setScale(1);
    if (lb.width > maxW) lb.setScale(maxW / lb.width);
}

var PartnerMain = BaseLayer.extend({
    // [Ninja Rebirth] ADR 0079: icon hệ = nút; bấm mở bảng đổi hệ (chỉ sau thức tỉnh, ninja có >= 2 hệ trong element_opts)
    nrElementIcon: function(x, y) {
        var frame = "#hero_type_" + NR_heroElement(this._hero) + ".png";
        var btn = NumUnit.initButtonUI(frame, frame, this.onElementIcon, this);
        btn.setPressedActionEnabled(true);
        btn.setPosition(x, y);
        this.bg.addChild(btn, 1);
        return btn;
    },

    nrRefreshElementIcon: function() {
        if (!this.icon_type) return;
        var x = this.icon_type.x, y = this.icon_type.y;
        this.icon_type.removeFromParent();
        this.icon_type = this.nrElementIcon(x, y);
    },

    onElementIcon: function() {
        var hero = this._hero;
        if (this.isQualitying || !hero) return;
        var opts = NR_elementOpts(hero);
        if (hero.status == Hero.HERO_NONE || !hero.has_awake) { NumUnit.prompts(NR_T("Thức tỉnh để đổi hệ")); return; }
        if (opts.length < 2) { NumUnit.prompts(NR_T("Ninja này không đổi được hệ")); return; }
        cc.director.getRunningScene().addChild(new NRElementPicker(hero, opts, this), 150);
    },

    // gọi từ NRElementPicker sau khi server đổi hệ (gói Hero đã cập nhật ninja gốc -> lấy lại bản giải nén)
    nrElementChanged: function() {
        if (this._hero.link)
            this._hero = this._hero.link.getUnzipObj();
        else
            this._hero = this._hero.getUnzipObj();
        this.nrRefreshElementIcon();
        NinjaMainLayer.needUpdate = true;
    },

    bg: null,
    menu: null,
    popup1: null,
    popup2: null,
    _light_hero: null,     // 进阶人物闪光
    _light_btn: null,      // 进阶按钮提示光
    _light_equip: null,      // 装备闪光
    _hasEquip: false,      // 有装备装备
    _developBtn: null,     // 进阶按钮
    _awakenLightBtn: null, // 觉醒高光按钮

    isMoving: false,   // 弹窗移动中
    select: null,      // 当前所选中的左侧弹窗
    icon_type: null,   // 忍者五行图标
    txt_name: null,    // 当前忍者名字
    armatureHero: null,// 当前忍者动画
    _effect_hun: null,   // 魂魄动画
    _txt_level: null,  // 当前忍者等级
    _txt_exp: null,    // 当前忍者经验

    _herosId: null,    // 显示过的忍者ID
    _herosRes: null,   // 显示过的忍者res
    _hero: null,       // 当前显示忍者
    _heros: null,      // 所有已得忍者
    _index: 0,         // 当前显示忍者序号
    _max_tails: 0,     // 最大尾兽 0 未解锁一个
    _txt_unLock: null,   // 解锁所需魂魄文本

    _expTop: null,
    _expBottom: null,

    equipBtns: null,   // 当前装备
    equipImgs: null,   // 进阶时飞行的装备图
    upgradeObj: null,  // 进阶前属性储存
    isQualitying: false, // 进阶中

    btn_equip_guide: null,
    _mannerBtn: null,
    _attributeBtn: null,
    _tail_ball: null,
    bamenImage:null,

    ctor: function(heros, index) {
        this._super();

        this._hasEquip = false;
        this.select = PARTNER.NONE;
        this._heros = heros;
        this._hero = heros[index];
        if (!this._hero.link)
        {
            this._hero = this._hero.getUnzipObj();
        }
        else{
            this._hero = this._hero.link.getUnzipObj();
        }
        this._index = index;
        this._herosId = [];
        this._herosRes = [];
        this.equipBtns = [];
        this.equipImgs = [];
        NinjaMainLayer.lastHeroId = this._hero.id;
        MAINSCENE.currentViewStatus = MAINSCENE.NINJA_VIEW;

        this.unLock_soul = ConfigGlobalVar.BEAST_UNLOCK_NEED_SOUL.split(",");

        this.initBg();

        // 新手引导
        if (GameGuideStep == 7)
        {
            gameGuide.continueStep(11, this.btn_equip_guide);
        } else if (GameGuideStep == 11)
        {
            gameGuide.continueStep(17, this._mannerBtn);
        }
    },

    initBg: function() {
        this.bg = NumUnit.initImage(WINSIZE.width / 2 + 188, WINSIZE.height / 2, resPlist.ninjia_baseboard, this, 7);
        // 初始显示 详细信息
        this.popup1 = new PartnerPopup(PARTNER.ATTRIBUTE, this._hero);
        this.popup1.setPosition(-255, 0);
        this.addChild(this.popup1, 6);
        this.select = PARTNER.ATTRIBUTE;

        // 经验条
        this._expBottom = NumUnit.initImage(215, 110, resPlist.bar_hun_floor, this.bg);
        this._effect_hun = NumUnit.onEffectforever(this.bg, this._expBottom.x - 135, this._expBottom.y + 18, "skeleton_ninja_hun", "texture_ninja_hun", "effect_ninja_hun");
        this._effect_hun.setLocalZOrder(2);

        this._expTop = cc.ProgressTimer.create(cc.Sprite.create(resPlist.bar_hun));
        this._expTop.setType(cc.ProgressTimer.TYPE_BAR);
        this._expTop.x = this._expBottom.x;
        this._expTop.y = this._expBottom.y;
        this._expTop.midPoint = cc.p(0, 0.5);
        this._expTop.barChangeRate = cc.p(1, 0);
        this._expTop.setPercentage(0);
        this.bg.addChild(this._expTop, 1);

        this._txt_unLock = NumUnit.initLabel(this._expBottom.x, this._expBottom.y, this.bg, Cache.languageConfig.Partner_unlock, "-/-");
        this._txt_unLock.setLocalZOrder(2);
        this.updateSoul();

        var soulBtn = new cc.MenuItemImage(resPlist.icon_add, resPlist.icon_add, this.onSoulComing, this);
        soulBtn.setPosition(355, this._txt_unLock.y);

        // 详细属性 按钮
        var attributeBtn = this._attributeBtn = new cc.MenuItemImage(UiRes.button_middle_choose, UiRes.button_middle_down, function() { this.sidePopup(PARTNER.ATTRIBUTE); }, this);
        attributeBtn.setPosition(120, 50);
        var txt_attribtte = NumUnit.initLabelWithStrParser(attributeBtn.width / 2, attributeBtn.height / 2, attributeBtn, LANSTR.PartnerMain_attribtte, null, null, null, null, null, null, null, gameColor.btn_yellow, 3);
        txt_attribtte.setLocalZOrder(2);

        // 技能升级 按钮
        var mannerBtn = this._mannerBtn = new cc.MenuItemImage(UiRes.button_middle_up, UiRes.button_middle_down, function() { this.sidePopup(PARTNER.MANNER); }, this);
        mannerBtn.setPosition(290, 50);
        var txt_manner = NumUnit.initLabelWithStrParser(mannerBtn.width / 2, mannerBtn.height / 2, mannerBtn, LANSTR.PartnerMain_manner, null, null, null, null, null, null, null, gameColor.btn_yellow, 3);
        txt_manner.setLocalZOrder(2);


        // 进阶
        this._developBtn = new cc.MenuItemImage(UiRes.button_small_blue_up, UiRes.button_small_blue_down, this.upgradeQuality, this);
        this._developBtn.setPosition(440, 232);
        NumUnit.initLabelWithStrParser(this._developBtn.width / 2, this._developBtn.height / 2, this._developBtn, LANSTR.PartnerMain_develop, null, null, null, null, null, null, null, gameColor.btn_blue, 3);

        // 进阶 提示
        var developTipBtn = new cc.MenuItemImage(resPlist.btn_quality, resPlist.btn_quality, this.upgradeTip, this);
        developTipBtn.setPosition(360, 245);
        this._developTipBtn = developTipBtn

        // 觉醒高光
        this._awakenLightBtn = new cc.MenuItemImage(resPlist.awaken_light, resPlist.awaken_light, this.toAwaken, this);
        this._awakenLightBtn.setPosition(this._developBtn.x, this._developBtn.y);
        this._awakenLightBtn.setVisible(false);

        // 升级
        var upgradeBtn = new cc.MenuItemImage(UiRes.button_small_blue_up, UiRes.button_small_blue_down, this.upgradeLevel, this);
        upgradeBtn.setPosition(440, 170);
        NumUnit.initLabelWithStrParser(upgradeBtn.width / 2, upgradeBtn.height / 2, upgradeBtn, LANSTR.PartnerMain_upgrade, null, null, null, null, null, null, null, gameColor.btn_blue, 3);

        // 尾兽
        var tailBtn = new cc.MenuItemImage(UiRes.button_small_blue_up, UiRes.button_small_blue_down, this.onTail, this);
        tailBtn.setPosition(440, 108);
        NumUnit.initLabelWithStrParser(tailBtn.width / 2, tailBtn.height / 2, tailBtn, LANSTR.PartnerMain_tail, null, null, null, null, null, null, null, gameColor.btn_blue, 3);

        // 友情
        var friendBtn = new cc.MenuItemImage(UiRes.button_small_blue_up, UiRes.button_small_blue_down, this.onFriend, this);
        friendBtn.setPosition(440, 46);
        NumUnit.initLabelWithStrParser(friendBtn.width / 2, friendBtn.height / 2, friendBtn, LANSTR.PartnerMain_8_gate, null, null, null, null, null, null, null, gameColor.btn_blue, 3);
        this._friendBtn  = friendBtn

        if(this._hero.bagate_level > 0)
            this.bamenImage = NumUnit.initImage(this._friendBtn.width/2, 10, NumUnit.getBamenSprite(this._hero.bagate_level), this._friendBtn);

        // 宝石
        if(gamePlayer.team_lv >= (ConfigGlobalVar.GEM_OPEN_LV || 0))
        {
            // NR: 3 nút gem / equip / skin dùng bộ ảnh vẽ lại đồng bộ res/nr_tool/btn_*.png (100x80, cùng tỉ lệ 0.9, cách đều 80)
            var gemTex = NR_sideBtnFrame("btn_gem") || resPlist.gem_page;
            var gemBtn = NumUnit.initButtonUI(gemTex, gemTex, this.goGemLayer, this);
            gemBtn.setPosition(10, this.bg.height/2);
            gemBtn.setScale(0.9);
            NumUnit.nrPressFx(gemBtn);
            this.bg.addChild(gemBtn, 5);
        }


        this.refreshNinjaToolButton();
        this.refreshSkinButton();
        this.refreshResetButton(); // NR: nút "reset" (thùng rác) trên nút gem
        var nrQBtn = NumUnit.nrPressFx(NumUnit.initButtonUI(UiRes.button_small_blue_up, UiRes.button_small_blue_down, function() {
            if (this.isQualitying || !this._hero || this._hero.status == Hero.HERO_NONE) return;
            NRQualityPicker.open(this._hero, this);
        }, this));
        nrQBtn.setPosition(10, this.bg.height / 2 + 100);
        nrQBtn.setScale(0.8);
        NumUnit.initLabelBlue(57, 32, nrQBtn, 26, NR_T("Phẩm"));
        this.bg.addChild(nrQBtn, 7);
        // NR: đổi trang phục -> vẽ lại hình ninja đang xem
        var _skinThis = this;
        EventDispatcher.shared().addListener(SVRCMD.Hero, function(cmd, data) {
            if (data && data.data && data.data.hero && _skinThis._hero && data.data.hero.hero_id == _skinThis._hero.id &&
                data.data.hero.hasOwnProperty("skin") && (data.data.hero.skin || 0) != (_skinThis._shownSkin || 0)) {
                _skinThis._hero.skin = data.data.hero.skin || 0;
                // chỉ số đổi theo skin (Thủ / C.Thủ): lấy lại bản tướng mới (gamePlayer đã cập nhật từ gói này) + lực chiến
                EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
                _skinThis.addArmatureHero(_skinThis._hero);
            }
        }, this);

        this.menu = cc.Menu.create(soulBtn, attributeBtn, mannerBtn, this._developBtn, this._awakenLightBtn, upgradeBtn, tailBtn, friendBtn, developTipBtn);
        this.menu.setPosition(0, 0);
        this.bg.addChild(this.menu, 3);

        // 6个装备按钮
        this.high_quality_txt = NumUnit.initLabel(372, 380, this.bg, 26, LANSTR.Max_quality || "", gameColor.gold, null, 0, 0, 0.5);
        NR_fitLabel(this.high_quality_txt, 200); // NR: chữ dài (vn "Đã đến hình thức cao nhất") không tràn ra ngoài khung
        var equips = this._hero.getEquip()
        if(equips)
        {
            for (var i = 1; i <= 6; i++)
            {
                this.equipBtns[i] = this.addEquipBtn(i, this._hero.getEquip()[i]);

                if (i == 1)
                {
                    this.btn_equip_guide = this.equipBtns[1];
                }
            }

            this.high_quality_txt.setVisible(false)
        }
        else
        {
            this.high_quality_txt.setVisible(true)
        }
        this.upgradeQualityPrompt();

        // 姓名、属性类型
        var name_floor = NumUnit.initImage(170, 265, resPlist.ninja_name, this.bg);
        this.txt_name = NumUnit.initLabel(name_floor.width / 2, name_floor.height / 2, name_floor, Cache.languageConfig.Partner_name, this._hero.config.name);
        this.icon_type = this.nrElementIcon(name_floor.x - 90, name_floor.y);

        // 各项属性
        this.initProperty();

        // 尾兽小圆圈
        this.updateTails();

        // 关闭按钮
        NumUnit.initBtnClose(this.bg.width, this.bg.height - 10, this.bg, this.onClose, 4, this);

        // 左按钮
        var btn_left = NumUnit.initButtonUI(UiRes.button_arrow_left, UiRes.button_arrow_left, this.onLeft, this);
        btn_left.setPosition(50, WINSIZE.height / 2);
        this.addChild(btn_left, 8);
        // 右按钮
        var btn_right = NumUnit.initButtonUI(UiRes.button_arrow_right, UiRes.button_arrow_right, this.onRight, this);
        btn_right.setPosition(WINSIZE.width - 50, WINSIZE.height / 2);
        this.addChild(btn_right, 8);


        // 通过跳转的装备界面
        if (NinjaMainLayer.lastEquip && NinjaMainLayer.lastEquipIndex > 0)
        {
            var equipView = new EquipView(this._hero, NinjaMainLayer.lastEquip, NinjaMainLayer.lastEquipIndex, this.equipEquip, this);
            this.addChild(equipView, 10);
        }

        // 通过跳转的上个战斗地图
        if (mapMainIsAgain)
        {
            mapMainIsAgain = false;
            var targe = cc.director.getRunningScene();
            var difficult = parseInt(mapMainChapterId / 1000) % 10 + 1;
            var fightGo = new FightGoView(mapMainChapterId, targe, difficult);
            targe.addChild(fightGo, 25);
        }

        // 装备更新 （扫荡、尾兽用）
        var _this = this;
        EventDispatcher.shared().addListener(EventConst.updateEquip, function() {
            _this.updateEquip();
            _this.updateSoul();
            _this.updateTails();
        }, Delgate.delgate_PartnerMain);

        // 忍者变更
        EventDispatcher.shared().addListener(EventConst.updateHeroView, function(cmd, data) {
            var hero = data;
            if (hero.link)
                hero = _this._hero = hero.link.getUnzipObj();
            else
                hero = _this._hero = hero.getUnzipObj();

            for (var i = 0; i < _this._heros.length; i++)
            {
                if (_this._heros[i].id == hero.id)
                {
                    _this._index = i;
                    break;
                }
            }
            NinjaMainLayer.lastHeroId = _this._hero.id;
            _this.icon_type.removeFromParent();
            _this.icon_type = _this.nrElementIcon(80, 265);
            _this.txt_name.setString(hero.config.name);
            _this.addArmatureHero(hero);

            _this.updateEquip();
            _this.updateSoul();
            _this.updateTails();
        }, Delgate.delgate_PartnerMain);

        // 忍者动画
        this.addScroll();

        // 监听觉醒事件
        EventDispatcher.shared().addListener(EventConst.updateAwakenSkill, function(cmd, data) {
            // 创建待飞行的装备图
            _this.equipImgs = [];

            var equips = _this._hero.getEquip()
            if(equips)
            {
                for (var j = 1; j <= 6; j++)
                {
                    var equip = equips[j];
                    _this.equipImgs[j] = NumUnit.initImageTwo(_this.equipBtns[j].x, _this.equipBtns[j].y, "#equip_" + equip.config.img_id + ".jpg", "#item_frame_" + equip.config.quality + ".png", _this.bg, 4);
                    _this.equipImgs[j].tag = j;
                }
            }

            _this.upgradeObj = {};
            _this.upgradeObj.maxhp = _this._hero.maxhp;
            _this.upgradeObj.physicDmg = _this._hero.physicDmg;
            _this.upgradeObj.magicDmg = _this._hero.magicDmg;
            _this.upgradeObj.physicDef = _this._hero.physicDef;
            _this.upgradeObj.magicDef = _this._hero.magicDef;
            _this.upgradeObj.physicCirt = _this._hero.physicCirt;
            _this.upgradeObj.magicCirt = _this._hero.magicCirt;
            _this.upgradeObj.power = _this._hero.getPower();

            for (var i in gamePlayer.getHeros)
            {
                if (_this._hero.config.id == gamePlayer.getHeros[i].config.id)
                {
                    gamePlayer.getHeros[i].has_awake = 1;
                }
            }

            _this._hasEquip = true;
            _this.isQualitying = true;  // 进阶中
            _this._hero.quality.quality = Hero.QUALITY_JUEXING;
            _this.updateEquip();    // 更新装备

            // 飞装备
            _this.flyEquip();
            NinjaMainLayer.needUpdate = true;

            _this.addArmatureHero(_this._hero);   // 忍者动画

        }, Delgate.delgate_PartnerMain);
    },

    nrClipHero: function() {
        var clip = this._nrHeroClip;
        if (!clip) return;
        var B = 3000, st = clip.nrShape, H = this.bg.height;
        var box = function(x0, y0, x1, y1) {
            st.drawPoly([cc.p(x0, y0), cc.p(x1, y0), cc.p(x1, y1), cc.p(x0, y1)], cc.color.WHITE, 1, cc.color.WHITE);
        };
        st.clear();
        if (this.select == PARTNER.NONE) box(-B, -B, B, B);
        else
        {
            box(1, -B, B, B);        // khung phải
            box(-B, H + 1, 1, B);    // phía trên khung trái
        }
    },

    addScroll: function() {
        this.addArmatureHero(this._hero);   // 忍者动画
    },

    // 装备更新
    refreshNinjaToolButton: function() {
        if(this._ninjaToolBtn) this._ninjaToolBtn.removeFromParent(true);
        // icon nằm trong zhuanpan.plist; màn Quay thưởng gỡ atlas này khi đóng -> nạp lại để không rơi về nút xanh dự phòng
        if (!cc.spriteFrameCache.getSpriteFrame("tool_page.png")) cc.spriteFrameCache.addSpriteFrames(res.Zhuanpan_plist);
        var nrEq = NR_sideBtnFrame("btn_equip");
        var hasIcon = !!nrEq || !!cc.spriteFrameCache.getSpriteFrame("tool_page.png");
        var texture = nrEq || (hasIcon ? resPlist.tool_page : UiRes.button_small_blue_up);
        var button = this._ninjaToolBtn = NumUnit.nrPressFx(NumUnit.initButtonUI(texture, texture, this.goNinjaToolLayer, this));
        button.setPosition(10, this.bg.height/2 - 80);
        button.setScale(0.9);
        if(!hasIcon) NumUnit.initLabelYellow(button.width/2, button.height/2, button, 22, LANSTR.ninja_tool_equip || "Equip");
        this.bg.addChild(button, 7);
    },
    // NR: nút Trang phục (móc treo đồ) dưới nút nhẫn cụ -> SkinView.js
    refreshSkinButton: function() {
        if (this._skinBtn) this._skinBtn.removeFromParent(true);
        var frame = NR_sideBtnFrame("btn_skin") || ((typeof NrSkin !== "undefined") ? NrSkin.buttonFrame() : null);
        var texture = frame || UiRes.button_small_blue_up;
        var button = this._skinBtn = NumUnit.nrPressFx(NumUnit.initButtonUI(texture, texture, this.goSkinLayer, this));
        // cùng khung 100x80 / tỉ lệ 0.9 / x như nút nhẫn cụ (tool_page), cách đều 80 như gem -> equip
        button.setPosition(10, this.bg.height/2 - 160);
        button.setScale(0.9);
        if (!frame) NumUnit.initLabelYellow(button.width/2, button.height/2, button, 22, LANSTR.nr_skin_btn || "Skin");
        this.bg.addChild(button, 7);
    },
    // NR: nút "reset" (thùng rác) trên cùng cột, trên nút gem -> xoá tiến trình ninja (HeroResetView.js)
    refreshResetButton: function() {
        if (this._resetBtn) this._resetBtn.removeFromParent(true);
        var frame = NR_sideBtnFrame("btn_reset");
        var texture = frame || UiRes.button_small_blue_up;
        var button = this._resetBtn = NumUnit.nrPressFx(NumUnit.initButtonUI(texture, texture, this.goResetLayer, this));
        button.setPosition(10, this.bg.height/2 + 200); // tách hẳn lên trên, xa nhóm gem / equip / skin
        button.setScale(0.9);
        if (!frame) NumUnit.initLabelYellow(button.width/2, button.height/2, button, 22, "reset");
        this.bg.addChild(button, 7);
    },
    goResetLayer: function() {
        if (typeof NrHeroReset !== "undefined") NrHeroReset.open(this, this._hero);
    },
    goSkinLayer: function() {
        this.addChild(new SkinView(this._hero), 10);
    },
    updateEquip: function() {
        this.refreshNinjaToolButton();
        this.refreshSkinButton();
        this.refreshResetButton();
        this._hero._equips = this._hero.link._equips;

        var equips = this._hero.getEquip()

        if(equips)
        {
            for (var i = 1; i <= 6; i++)
            {
                if(this.equipBtns[i] != null) {
                    this.equipBtns[i].removeFromParent(true);
                    this.equipBtns[i] = null;
                } 
                this.equipBtns[i] = this.addEquipBtn(i, equips[i]);
            }

            this.high_quality_txt.setVisible(false)
        }
        else
        {
            for (var i = 1; i <= 6; i++)
            {
                if(this.equipBtns[i] != null) {
                    this.equipBtns[i].removeFromParent(true);
                    this.equipBtns[i] = null;
                } 
            }

            this.high_quality_txt.setString(LANSTR.Max_quality || "");
            NR_fitLabel(this.high_quality_txt, 200);
            this.high_quality_txt.setVisible(true);
        }

        this.upgradeQualityPrompt();
    },

    // 更新魂魄
    updateSoul: function() {
        this._hero.beasts = this._hero.link.beasts;
        this._max_tails = Object.keys(this._hero.beasts).length;
        var soul = gamePlayer.findSoulNum(this._hero.id);
        var percent = 0;
        if (this._max_tails < 9)
        {
            var soulMax = this.unLock_soul[this._max_tails];
            this._txt_unLock.setString(soul + "/" + soulMax);
            if (soul >= soulMax)
                percent = 100;
            else
                percent = soul / soulMax * 100;
        } else
        {
            this._txt_unLock.setString(LANSTR.PartnerMain_openall);
            percent = 100;
        }
        this._expTop.setPercentage(percent);
    },

    // 尾兽小圆圈
    updateTails: function() {
        if (this._tail_ball)
        {
            this._tail_ball.removeFromParent();
            this._tail_ball = null;
        }
        this._tail_ball = cc.Node.create();
        this._tail_ball.setPosition(45, this.bg.height - 290);
        this.bg.addChild(this._tail_ball);

        this._hero.beasts = this._hero.link.beasts;

        for (var i = 0; i < 9; i++)
        {
            var texture = resPlist.tails_icon_dark;
            if (this._hero.beasts[Tails.TAILS_ID_ONE + i])
                texture = resPlist.tails_icon;
            var ball = NumUnit.initImage(0, 28 * i, texture, this._tail_ball);
            ball.scale = 0.3;
        }
    },

    onLeft: function() {
        if (this.isQualitying)
            return;

        this._index -= 1;
        if (this._index < 0)
            this._index = this._heros.length - 1;
        this._hero = this._heros[this._index];

        if (this._hero.status != Hero.HERO_HAD)
        {
            this.onLeft();
            return;
        }
        
        EventDispatcher.shared().dispatchEvent(EventConst.updateHeroView, this._hero);
        EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
    },

    onRight: function() {
        if (this.isQualitying)
            return;

        this._index += 1;
        if (this._index >= this._heros.length)
            this._index = 0;
        this._hero = this._heros[this._index];

        if (this._hero.status != Hero.HERO_HAD)
        {
            this.onRight();
            return;
        }

        EventDispatcher.shared().dispatchEvent(EventConst.updateHeroView, this._hero);
        EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
    },

    // 更新忍者动画
    addArmatureHero: function(hero) {
        if (this.armatureHero)
        {
            juggler.remove(this.armatureHero);
            this.armatureHero.removeFromParent();
            this.armatureHero = null;
        }

        var icon_id = Hero.getHeroModelId(hero); // NR: hình theo trang phục đang mặc
        this._shownSkin = hero.skin || 0;

        var _this = this;
        cc.loader.load(["res/character/skeleton_" + icon_id + ".json", "res/character/texture_" + icon_id + ".json", "res/character/texture_" + icon_id + ".png"], function() {
            if (_this._hero.id != hero.id)
                return;

            _this.armatureHero = DragonBonesNode.create("skeleton_" + icon_id, "texture_" + icon_id, "character_" + icon_id);
            if (!_this.armatureHero)
                return;

            // 已加载过的人物存起来
            var isLoad = false;
            for (var i in _this._herosId)
            {
                if (_this._herosId[i] == icon_id)
                {
                    isLoad = true;
                    break;
                }
            }

            if (!isLoad)
            {
                _this._herosId.push(icon_id);
                _this._herosRes.push("res/character/texture_" + icon_id + ".png")
            }

            _this.armatureHero.setPosition(160, 310);
            _this.armatureHero.scaleX = _this.armatureHero.scaleY = 1.2;
            if (_this._nrHeroClip) _this._nrHeroClip.removeFromParent();
            var nrClip = _this._nrHeroClip = cc.ClippingNode.create();
            nrClip.nrShape = cc.DrawNode.create();
            nrClip.stencil = nrClip.nrShape;
            nrClip.addChild(_this.armatureHero);
            _this.bg.addChild(nrClip, 1);
            _this.nrClipHero();
            _this.armatureHero.gotoAndPlay("wait");

            // 忍者动作还原
            var animationEnd = function(event) {
                if (event.getMovementID() != 'wait')
                {
                    _this.armatureHero.gotoAndPlay("wait");
                }
            };

            juggler.add(_this.armatureHero);

            if (cc.sys.isNative)
            {
                var listener = cc.EventListenerCustom.create(dragonBones.events.AnimationEvent.LOOP_COMPLETE, animationEnd);
                _this.armatureHero.getEventDispatcher().addEventListenerWithSceneGraphPriority(listener, _this.armatureHero);
            } else
            {
                _this.armatureHero.addEventListener(dragonBones.events.AnimationEvent.LOOP_COMPLETE, animationEnd);
            }

            var onTouch = cc.EventListener.create({
                event: cc.EventListener.TOUCH_ONE_BY_ONE,
                swallowTouches: true, // true 只会触发一个
                onTouchBegan: function(touch, event) {
                    var target = event.getCurrentTarget();

                    var locationInNode = target.convertToNodeSpace(touch.getLocation());
                    var rect = cc.rect(_this.armatureHero.x - 50, _this.armatureHero.y, 100, 170);  // w:100 h:170

                    if (cc.rectContainsPoint(rect, locationInNode))
                    {
                        return true;
                    }
                    return false;
                },
                onTouchEnded: function(touch, event) {
                    var inx = Math.floor(Math.random() * 6);
                    _this.armatureHero.gotoAndPlay(Hero.ACTION_NAME[inx]);
                }
            });

            cc.eventManager.addListener(onTouch, _this.bg);
        });
    },

    // 6个装备按钮
    addEquipBtn: function(index, equip) {
        if (!equip)
            return;

        var _this = this;
        var btn = null;

        // 查看装备
        var showEquip = function() {
            var equipView = new EquipView(_this._hero, equip, index, _this.equipEquip, _this);
            this.addChild(equipView, 10);
        };

        // 未装备时
        if (equip.status == Equip.EQUIP_NONE)
        {
            if (this._hero.quality.quality <= Hero.QUALITY_MAX_QUALITY - 1)
                btn = new cc.MenuItemImage(resPlist.equip_floor, resPlist.equip_floor, showEquip, this);
            else
                btn = new cc.MenuItemImage(resPlist.equip_floor, resPlist.equip_floor, function() { }, this);
            btn.tag = index;
            if (gamePlayer.findEquipNum(equip.id) && this._hero.quality.quality <= Hero.QUALITY_MAX_QUALITY - 1)
            {
                if (equip.config.level > this._hero.level || equip.config.quality > this._hero.quality.quality)
                {
                    NumUnit.initImage(btn.width / 2 + 15, btn.height / 2 + 15, resPlist.add_blue_big, btn);
                    NumUnit.initImage(btn.width / 2, btn.height / 2 - 25, resPlist.text_weizhuangbei, btn);   // 未装备
                } else
                {
                    NumUnit.initImage(btn.width / 2 + 15, btn.height / 2 + 15, resPlist.add_green_big, btn);
                    NumUnit.initImage(btn.width / 2, btn.height / 2 - 25, resPlist.text_kezhuangbei, btn);    // 可装备
                }
            } else if (gamePlayer.findForgeResult(equip) && this._hero.quality.quality <= Hero.QUALITY_MAX_QUALITY - 1)
            {
                if (equip.config.level > this._hero.level || equip.config.quality > this._hero.quality.quality)
                {
                    NumUnit.initImage(btn.width / 2 + 15, btn.height / 2 + 15, resPlist.add_blue_big, btn);
                    NumUnit.initImage(btn.width / 2, btn.height / 2 - 25, resPlist.text_weizhuangbei, btn);   // 未装备
                } else
                {
                    NumUnit.initImage(btn.width / 2 + 15, btn.height / 2 + 15, resPlist.add_green_big, btn);
                    NumUnit.initImage(btn.width / 2, btn.height / 2 - 25, resPlist.text_kehecheng, btn);      // 可合成
                }
            } else
            {
                NumUnit.initImage(btn.width / 2, btn.height / 2 - 25, resPlist.text_wuzhuangbei, btn);        // 无装备
            }
        } else
        {
            // 有装备时
            var str_name = "#equip_" + equip.config.img_id + ".jpg";
            btn = new cc.MenuItemImage(str_name, str_name, showEquip, this);
            btn.tag = index;

            NumUnit.initImage(btn.width / 2, btn.height / 2, "#item_frame_" + equip.config.quality + ".png", btn); // 品质边框
        }

        btn.x = 334 + 102 * ((index - 1) % 2);
        btn.y = this.bg.height - 102 * (Math.floor((index - 1) / 2) + 1) + 35;
        this.menu.addChild(btn);

        return btn;
    },

    // 穿上装备
    equipEquip: function(index, equip) {
        this._hasEquip = true;

        this.onEffectEquip(this.equipBtns[index].x, this.equipBtns[index].y);

        // 飘字
        var strArr = EquipView.fightIntro(equip.config);
        for (var i in strArr)
        {
            var txt = NumUnit.initLabelBlack(160, 480, this.bg, 24, strArr[i], cc.color.GREEN);
            txt.setOpacity(0);
            txt.setLocalZOrder(3);
            var delay = cc.DelayTime.create(i * 0.6);
            var moveUp = cc.MoveBy.create(0.7, cc.p(0, 60));
            var fade = cc.FadeTo.create(0.7, 100);
            var seq = cc.Sequence.create(delay, cc.CallFunc.create(function() {
                this.setOpacity(255);
            }, txt), cc.Spawn.create(moveUp, fade), cc.CallFunc.create(function() {
                this.removeFromParent();
            }, txt));
            txt.runAction(seq);
        }

        this.updateEquip();
        EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
    },

    // 各项属性
    initProperty: function() {
        var name_level = NumUnit.initImage(45, 215, resPlist.text_level, this.bg, 0, 0); // 等级
        this._txt_level = NumUnit.initLabel(name_level.x + name_level.width - 15, name_level.y - 3, this.bg, 30, this._hero.level, null, null, 0, 0, 0);

        var name_power = NumUnit.initImage(180, name_level.y, resPlist.text_fight, this.bg, 0, 0); // 战斗力
        var txt_power = NumUnit.initLabel(name_power.x + name_power.width + 5, name_power.y - 3, this.bg, 30, this._hero.getPower(), null, null, 0, 0, 0);

        var name_exp = NumUnit.initImage(name_level.x, 165, resPlist.text_exp, this.bg, 0, 0); // 经验
        this._txt_exp = NumUnit.initLabel(name_exp.x + name_exp.width - 15, name_exp.y - 3, this.bg, 30, this._hero.exp + "/" + this._hero.maxExp, null, null, 0, 0, 0);

        var quality_floor = NumUnit.initImage(160, this.bg.height - 45, resPlist.ninja_level_frame, this.bg);
        var quality_name = NumUnit.initImage(quality_floor.x, quality_floor.y, "#ninja_level_" + this._hero.quality.quality + ".png", this.bg, 1);

        var _this = this;
        EventDispatcher.shared().addListener(EventConst.updateHero, function() {
            if (_this._hero.link)
                 _this._hero = _this._hero.link.getUnzipObj();
            else
                _this._hero = _this._hero.getUnzipObj();
            //_this._hero = _this._hero.link.getUnzipObj();
            quality_name.removeFromParent();
            quality_name = NumUnit.initImage(quality_floor.x, quality_floor.y, "#ninja_level_" + _this._hero.quality.quality + ".png", _this.bg, 1);
            txt_power.setString(_this._hero.getPower());
            _this.updateExp();

        if(_this.bamenImage != null) _this.bamenImage.removeFromParent()
        if(_this._hero.bagate_level > 0)
            _this.bamenImage = NumUnit.initImage(_this._friendBtn.width/2, 10, NumUnit.getBamenSprite(_this._hero.bagate_level), _this._friendBtn);
        }, Delgate.delgate_PartnerMain);
    },

    // 更新经验条
    updateExp: function() {
        this._txt_level.setString(this._hero.level);
        this._txt_exp.setString(this._hero.exp + "/" + this._hero.maxExp);
        //        if(this._hero.exp == this._hero.maxExp) {
        //            this._expBottom.setSpriteFrame("ninja_exp_max.png");
        //        } else {
        //            this._expBottom.setSpriteFrame("ninja_exp_floor.png");
        //        }
    },

    // 升级界面（吃经验）
    upgradeLevel: function() {
        var upgradeView = new UpgradeView(this._hero);
        this.addChild(upgradeView, 10);
    },

    // 进阶提示
    upgradeQualityPrompt: function() {
        // 到达最高品阶
        this._awakenLightBtn.setVisible(false);

        if (this._hero.quality.quality == Hero.QUALITY_LIUDAO)
        {
            if (this._light_btn)
            {
                this._light_btn.visible = false;
            }

            this._developBtn.visible = false;

            if (this._hero.config.can_awake == AWAKE_YES)
            {
                for (var i = 1; i <= 6; i++)
                {
                    if (this._hero.getEquip()[i].status == Equip.EQUIP_NONE)
                    {
                        if (this._light_btn)
                        {
                            this._light_btn.visible = false;
                        }
                        return;
                    }
                }

                this._awakenLightBtn.setVisible(true);
            }
            else
            {
                this._developTipBtn.visible = false
            }

            return;
        } else if (this._hero.quality.quality == Hero.QUALITY_AWAKENONE)
        {
            //has awaken
            this._developBtn.visible = true;

        } else if (this._hero.quality.quality == Hero.QUALITY_AWAKENTWO) //觉醒+2
        {
            this._developBtn.visible = true;

        }
        else if (this._hero.quality.quality == Hero.QUALITY_SUPER_AWAKENONE) //超觉醒+1
        {
            this._developBtn.visible = true;

        }
        else if (this._hero.quality.quality == Hero.QUALITY_SUPER_AWAKETWO) //超觉醒+2
        {
            this._developBtn.visible = true;

        }

        else if (this._hero.quality.quality == Hero.QUALITY_SUPER_AWAKETHERR) // 超觉醒+3
        {
            this._developBtn.visible = false;
            if (this._light_btn)
            {
                this._light_btn.visible = false;
            }

            this._developTipBtn.visible = false
            return;
        }

        this._developBtn.visible = true;
        this._developTipBtn.visible = true

        for (var i = 1; i <= 6; i++)
        {
            if (this._hero.getEquip()[i].status == Equip.EQUIP_NONE)
            {
                if (this._light_btn)
                {
                    this._light_btn.visible = false;
                }
                return;
            }
        }

        // 进阶为六道 尾兽要求满 魂魄数>=100
        if (this._hero.quality.quality == Hero.QUALITY_LIUDAO - 1)
        {
            this._hero.beasts = this._hero.link.beasts;
            if (Object.keys(this._hero.beasts).length < 9 || this._hero.beasts[Tails.TAILS_ID_ONE + 8].level < Tails.MAX_LEVEL)
            {
                return;
            }

            if (gamePlayer.findSoulNum(this._hero.id) < 100)
                return;
        }

        if (this._light_btn)
        {
            this._light_btn.visible = true;
            this._light_btn.gotoAndPlay("effect");
            return;
        }

        this._light_btn = DragonBonesNode.create("skeleton_develop_btn", "texture_develop_btn", "effect_develop_btn");
        if (this._light_btn)
        {
            this._light_btn.setPosition(this._developBtn.x, this._developBtn.y);
            this.bg.addChild(this._light_btn, 5);
            this._light_btn.gotoAndPlay("effect");
            juggler.add(this._light_btn);
        }
    },

    // 进阶
    upgradeQuality: function() {
        for (var i = 1; i <= 6; i++)
        {
            if (this._hero.getEquip()[i].status == Equip.EQUIP_NONE)
            {
                NumUnit.prompts(LANSTR.PartnerMain_urgradequality);
                return;
            }
        }

        var qualityData = Config.hero_quality_up[this._hero.quality.quality]

        // if (this._hero.quality.quality == Hero.QUALITY_LIUDAO - 1)
        // {
        //     // 六道
        //     this._hero.beasts = this._hero.link.beasts;
        //     if (Object.keys(this._hero.beasts).length < 9 || this._hero.beasts[Tails.TAILS_ID_ONE + 8].level < Tails.MAX_LEVEL)
        //     {
        //         NumUnit.prompts(LANSTR.PartnerMain_urgradequality_tails);
        //         return;
        //     }

        //     if (gamePlayer.findSoulNum(this._hero.id) < 100)
        //     {
        //         NumUnit.prompts(LANSTR.PartnerMain_urgradequality_hun);
        //         return;
        //     }
        // }

        // 升级 觉醒+1 特殊处理
        if (qualityData.type == 2)
        {
            // 觉醒+1
            if (gamePlayer.findSoulNum(this._hero.id) < 300)
            {
                NumUnit.prompts(LANSTR.PartnerMain_awaken_one_hun);
                return;
            }

            var equip_arr = this._hero.config.awake2_equip_ids.split(",");

            if (equip_arr != "")
            {
                for (var i = 0; i < equip_arr.length; ++i)
                {
                    var flag = false
                    var equip_id = equip_arr[i]
                    for (var j = 0; j < gamePlayer.equips.length; j++)
                    {
                        if (equip_id == gamePlayer.equips[j].config.id)
                        {
                            flag = true
                            break;
                        }
                    }

                    if (!flag)
                    {
                        // 道具不足
                        if (Config.equip[equip_id])
                            NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_awaken3_equip, Config.equip[equip_id]["name"]));
                        else
                            NumUnit.prompts(LANSTR.PartnerMain_awaken3_equip_ex)
                        return;
                    }
                }
            }
        }


        this._hero.beasts = this._hero.link.beasts;
        var tailNum = qualityData.need_fruit

        if (tailNum > 0 && (Object.keys(this._hero.beasts).length < tailNum || this._hero.beasts[Tails.TAILS_ID_ONE + (tailNum - 1)].level < qualityData.fruit_level))
        {
            NumUnit.prompts(LANSTR.PartnerMain_urgradequality_tails);
            return;
        }

        if (qualityData.need_soul > 0 && gamePlayer.findSoulNum(this._hero.id) < qualityData.need_soul)
        {
            NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_super_awaken_one, qualityData.need_soul));
            return;
        }

        var equip_arr = qualityData.need_item.split(",");
        if (equip_arr != "" && equip_arr != "0")
        {
            var itemList = {}
            for (var j = 0; j < equip_arr.length; j++)
            {
                var key = equip_arr[j]
                if(!itemList[key])
                {
                    itemList[key] = 1
                }
                else
                {
                    itemList[key]++
                }
            }


            for (k in itemList)
            {
                var flag = false
                var equip_id = k

                if (itemList[k] <= gamePlayer.findEquipNum(equip_id))
                {
                    flag = true
                }


                if (!flag)
                {
                    // 道具不足
                    if (Config.equip[equip_id])
                        NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_awaken4_equip,  itemList[k], Config.equip[equip_id]["name"]));
                    else
                        NumUnit.prompts(LANSTR.PartnerMain_awaken3_equip_ex)
                    return;
                }
            }
        }
  

        // if (this._hero.quality.quality == Hero.QUALITY_AWAKENTWO - 1)
        // {
        //     // 觉醒+2
        //     if (gamePlayer.findSoulNum(this._hero.id) < 400)
        //     {
        //         NumUnit.prompts(LANSTR.PartnerMain_awaken_two_hun);
        //         return;
        //     }

        //     var equip_arr = this._hero.config.awake3_equip_ids.split(",");

        //     if (equip_arr != "")
        //     {
        //         for (var i = 0; i < equip_arr.length; ++i)
        //         {
        //             var flag = false
        //             var equip_id = equip_arr[i]
        //             for (var j = 0; j < gamePlayer.equips.length; j++)
        //             {
        //                 if (equip_id == gamePlayer.equips[j].config.id)
        //                 {
        //                     flag = true
        //                     break;
        //                 }
        //             }

        //             if (!flag)
        //             {
        //                 // 道具不足
        //                 if (Config.equip[equip_id])
        //                     NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_awaken3_equip, Config.equip[equip_id]["name"]));
        //                 else
        //                     NumUnit.prompts(LANSTR.PartnerMain_awaken3_equip_ex)
        //                 return;
        //             }
        //         }
        //     }

        // }

        // if (this._hero.quality.quality == Hero.QUALITY_SUPER_AWAKENONE - 1)
        // {
        //     // 超凡觉醒
        //     if (gamePlayer.findSoulNum(this._hero.id) < 500)
        //     {
        //         NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_super_awaken_one, 500));
        //         return;
        //     }

        //     var equip_arr = this._hero.config.awake4_equip_ids.split(",");
        //     if (equip_arr != "")
        //     {
        //         var itemList = {}
        //         for (var j = 0; j < equip_arr.length; j++)
        //         {
        //             var key = equip_arr[j]
        //             if(!itemList[key])
        //             {
        //                 itemList[key] = 1
        //             }
        //             else
        //             {
        //                 itemList[key]++
        //             }
        //         }


        //         for (k in itemList)
        //         {
        //             var flag = false
        //             var equip_id = k

        //             if (itemList[k] <= gamePlayer.findEquipNum(equip_id))
        //             {
        //                 flag = true
        //             }


        //             if (!flag)
        //             {
        //                 // 道具不足
        //                 if (Config.equip[equip_id])
        //                     NumUnit.prompts(cc.formatStr(LANSTR.PartnerMain_awaken4_equip,  itemList[k], Config.equip[equip_id]["name"]));
        //                 else
        //                     NumUnit.prompts(LANSTR.PartnerMain_awaken3_equip_ex)
        //                 return;
        //             }
        //         }
        //     }
        //     else
        //     {
        //         return
        //     }

        // }

        // 创建待飞行的装备图
        this.equipImgs = [];
        for (var j = 1; j <= 6; j++)
        {
            var equip = this._hero.getEquip()[j];
            this.equipImgs[j] = NumUnit.initImageTwo(this.equipBtns[j].x, this.equipBtns[j].y, "#equip_" + equip.config.img_id + ".jpg", "#item_frame_" + equip.config.quality + ".png", this.bg, 4);
            this.equipImgs[j].tag = j;
        }

        this.upgradeObj = {};
        this.upgradeObj.maxhp = this._hero.maxhp;
        this.upgradeObj.physicDmg = this._hero.physicDmg;
        this.upgradeObj.magicDmg = this._hero.magicDmg;
        this.upgradeObj.physicDef = this._hero.physicDef;
        this.upgradeObj.magicDef = this._hero.magicDef;
        this.upgradeObj.physicCirt = this._hero.physicCirt;
        this.upgradeObj.magicCirt = this._hero.magicCirt;
        this.upgradeObj.power = this._hero.getPower();

        var _this = this;
        EventDispatcher.shared().addListener(SVRCMD.UpgradeQuality, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(Delgate.delgate_PartnerMain, SVRCMD.UpgradeQuality);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                for (var j = 1; j <= 6; j++)
                {
                    _this.equipImgs[j].removeFromParent();
                }
                return;
            }
            if (_this._hero.link)
                _this._hero = _this._hero.link.getUnzipObj();
            else
                _this._hero = _this._hero.getUnzipObj();

            _this._hasEquip = true;
            _this.isQualitying = true;  // 进阶中
            _this.updateEquip();    // 更新装备

            // 飞装备
            _this.flyEquip();
            NinjaMainLayer.needUpdate = true;
        }, Delgate.delgate_PartnerMain);

        Loading.add();
        Netty.shared().sendPackage(SVRCMD.UpgradeQuality, [this._hero.id]);
    },

    // 飞装备
    flyEquip: function() {
        var _this = this;
        for (var i = 1; i <= 6; i++)
        {
            //this.equipBtns[i].setEnabled(false);
            var delay = cc.DelayTime.create(i * 0.2);
            var moveto = cc.MoveTo.create(0.4, cc.p(160, 380));
            var easein = cc.EaseIn.create(moveto.clone(), 4);
            var seq = cc.Sequence.create(delay.clone(), easein.clone(), cc.CallFunc.create(function() {
                this.removeFromParent();
                if (this.tag == 6)
                {
                    EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
                    EventDispatcher.shared().dispatchEvent(EventConst.redMarkHonor);
                    if (_this.armatureHero)
                    {
                        _this.armatureHero.gotoAndPlay("win");
                    }
                    _this.onEffectQualiay();
                    //NumUnit.prompts(LANSTR.PartnerMain_jinjiechenggong);
                    // 飞数字
                    _this.showUpQuality();
                }
            }, this.equipImgs[i]));
            this.equipImgs[i].runAction(seq);
        }
    },

    // 进阶飞数字
    showUpQuality: function() {
        var strArr = [];
        if (this._hero.maxhp - this.upgradeObj.maxhp > 0)
            strArr.push(LANSTR.PartnerMain_hp + (this._hero.maxhp - this.upgradeObj.maxhp));
        if (this._hero.physicDmg - this.upgradeObj.physicDmg > 0)
            strArr.push(LANSTR.PartnerMain_physicDmg + (this._hero.physicDmg - this.upgradeObj.physicDmg));
        if (this._hero.magicDmg - this.upgradeObj.magicDmg > 0)
            strArr.push(LANSTR.PartnerMain_magicDmg + (this._hero.magicDmg - this.upgradeObj.magicDmg));
        if (this._hero.physicDef - this.upgradeObj.physicDef > 0)
            strArr.push(LANSTR.PartnerMain_phsicDef + (this._hero.physicDef - this.upgradeObj.physicDef));
        if (this._hero.magicDef - this.upgradeObj.magicDef > 0)
            strArr.push(LANSTR.PartnerMain_magicDef + (this._hero.magicDef - this.upgradeObj.magicDef));
        if (this._hero.physicCirt - this.upgradeObj.physicCirt > 0)
            strArr.push(LANSTR.PartnerMain_physicCirt + Math.round((this._hero.physicCirt - this.upgradeObj.physicCirt) * 100) + "%");
        if (this._hero.magicCirt - this.upgradeObj.magicCirt > 0)
            strArr.push(LANSTR.PartnerMain_magicCirt + Math.round((this._hero.magicCirt - this.upgradeObj.magicCirt) * 100) + "%");

        for (var i in strArr)
        {
            var txt = NumUnit.initLabelBlack(160, 480, this.bg, 24, strArr[i], cc.color.GREEN);
            txt.setOpacity(0);
            txt.setLocalZOrder(3);
            var delay = cc.DelayTime.create(i * 0.25 + 0.25);
            var moveUp = cc.MoveBy.create(0.25, cc.p(0, 60));
            var fade = cc.FadeTo.create(0.25, 100);
            var seq = cc.Sequence.create(delay, cc.CallFunc.create(function() {
                this.setOpacity(255);
            }, txt), cc.Spawn.create(moveUp, fade), cc.CallFunc.create(function() {
                this.removeFromParent();
            }, txt));
            txt.runAction(seq);
        }

        // 弹进阶窗
        var delay2 = cc.delayTime(strArr.length * 0.25 + 0.25);
        var func = cc.callFunc(function() {
            var popup = new UpQualityPopup(this._hero, this.upgradeObj);
            cc.director.getRunningScene().addChild(popup, 2);
            this.isQualitying = false;
        }, this);
        this.runAction(cc.sequence(delay2, func));
    },

    // 进阶效果
    onEffectQualiay: function() {
        if (this._light_hero)
        {
            this._light_hero.visible = true;
            this._light_hero.gotoAndPlay("effect");
        } else
        {
            this._light_hero = NumUnit.onEffectOnce(this.bg, 160, 310, "skeleton_hero_develop", "texture_hero_develop", "effect_hero_develop");
            this._light_hero.setLocalZOrder(5);
        }
    },

    // 装备效果
    onEffectEquip: function(xx, yy) {
        if (this._light_equip)
        {
            this._light_equip.setPosition(xx, yy);
            this._light_equip.visible = true;
            this._light_equip.gotoAndPlay("effect");
        } else
        {
            this._light_equip = NumUnit.onEffectOnce(this.bg, xx, yy, "skeleton_wear_equip", "texture_wear_equip", "effect_wear_equip");
            this._light_equip.setLocalZOrder(5);
        }
    },

    // 觉醒
    toAwaken: function() {
        cc.log("弹出觉醒界面");
        var target = cc.director.getRunningScene();
        var layer = new AwakenView(this._hero);
        target.addChild(layer, 2);
    },

    // 尾兽
    onTail: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.BEAST_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.PartnerMain_leveldadao + ConfigGlobalVar.BEAST_OPEN_LV + LANSTR.PartnerMain_jikaifang);
            return;
        }
        this.initLayer = function() {
            var tails = new TailsUpgrade(this._hero);
            cc.director.getRunningScene().addChild(tails, 2);
        };
        this.addRes(res_tails);
    },

    // 友情
    onFriend: function() { 
        if(this._hero.has_awake == 0){
            NumUnit.prompts(LANSTR.BaMen_Open_Tips); 
            return;
        }
        var gemLayer = new HeroBaMenView(this._hero);
        this.addChild(gemLayer, 10);

        //NumUnit.prompts(LANSTR.BeastItemRender_weikaifang);    
        // if (gamePlayer.team_lv < ConfigGlobalVar.FRIEND_OPEN_LV)
        // {
        //     NumUnit.prompts(LANSTR.PartnerMain_leveldadao + ConfigGlobalVar.FRIEND_OPEN_LV + LANSTR.PartnerMain_jikaifang);
        //     return;
        // }

        // if (FriendshipView.openNinja)
        // {
        //     this.onClose();
        // } else
        // {
        //     NinjaMainLayer.openFriend = true;
        //     var targe = cc.director.getRunningScene();
        //     var layer = new FriendshipView(targe);
        //     targe.addChild(layer, 2);
        // }
    },

    // 魂魄来源
    onSoulComing: function() {
        var coming = new SoulComingView(this._hero);
        this.addChild(coming, 10);
    },

    // 左侧弹窗
    sidePopup: function(btnType) {

        if (this.isMoving)   // 移动中，则按钮无效
            return;

        this.isMoving = true;

        if (btnType == PARTNER.ATTRIBUTE)        // 详细属性
        {
            this._mannerBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_up));
            if (this.select != PARTNER.ATTRIBUTE)
            {
                this._attributeBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_choose));
            } else
            {
                this._attributeBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_up));
            }
        }
        else if (btnType == PARTNER.MANNER)      // 技能升级
        {
            this._attributeBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_up));
            if (this.select != PARTNER.MANNER)
            {
                this._mannerBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_choose));
            } else
            {
                this._mannerBtn.setNormalImage(cc.Sprite.create(UiRes.button_middle_up));
            }
        }

        if (this.select != PARTNER.NONE) // 当左侧有弹窗时
        {
            this.popup1.setLocalZOrder(1);  // 重新设置层级

            if (this.select == btnType)  // 当选中当前按钮时
            {
                var action3 = cc.MoveTo.create(0.3, cc.p(this.bg.x - 188, this.bg.y));
                this.bg.runAction(cc.Sequence.create(action3));

                var action4 = cc.MoveTo.create(0.3, cc.p(this.popup1.x + 255, this.popup1.y));
                this.popup1.runAction(cc.Sequence.create(action4, cc.CallFunc.create(function() {
                    this.removeChild(this.popup1);
                    this.select = PARTNER.NONE;
                    this.nrClipHero();
                    this.isMoving = false;
                }, this)));

                return;
            }

            // 新建一弹窗popup2 与 popup1 切换
            var action_1 = cc.MoveTo.create(0.1, cc.p(this.popup1.x + 350, this.popup1.y));
            this.popup1.runAction(cc.Sequence.create(action_1, cc.CallFunc.create(function() {
                this.removeChild(this.popup1);
            }, this)));

            this.popup2 = new PartnerPopup(btnType, this._hero);
            this.addChild(this.popup2, 0);

            var action_2 = cc.MoveTo.create(0.3, cc.p(this.popup2.x - 255, this.popup2.y));
            this.popup2.runAction(cc.Sequence.create(action_2, cc.CallFunc.create(function() {
                this.popup1 = this.popup2;
                this.popup1.setLocalZOrder(6);   // 完成动作后 设至上层
                this.select = btnType;
                this.nrClipHero();
                this.isMoving = false;
            }, this)));

        }
        else    // 左侧没有弹窗时
        {
            var action1 = cc.MoveTo.create(0.3, cc.p(this.bg.x + 188, this.bg.y));
            this.bg.runAction(cc.Sequence.create(action1));

            this.popup1 = new PartnerPopup(btnType, this._hero);
            this.addChild(this.popup1, 1);

            var action2 = cc.MoveTo.create(0.3, cc.p(this.popup1.x - 255, this.popup1.y));
            this.popup1.runAction(cc.Sequence.create(action2, cc.CallFunc.create(function() {
                this.popup1.setLocalZOrder(6);   // 完成动作后 设至上层
                this.select = btnType;
                this.nrClipHero();
                this.isMoving = false;
            }, this)));

        }
    },

    upgradeTip: function(){
        var coming = new UpgradeNeedView(this._hero);
        this.addChild(coming, 10);
    },

    goGemLayer: function(){
        var gemLayer = new PartnerGem(this._heros, this._index);
        this.addChild(gemLayer, 10);
    },

    goNinjaToolLayer: function(){
        var gemLayer = new PartnerNinjaTool(this._heros, this._index);
        this.addChild(gemLayer, 10);
    },

    onClose: function() {
        if (this.isQualitying)
            return;

        NinjaMainLayer.lastHeroId = 0;
        EventDispatcher.shared().dispatchEvent(EventConst.updateNinjaMainView, [this._hero]);
        if (FriendshipView.openNinja)
        {
            FriendshipView.openNinja = false;
            MAINSCENE.currentViewStatus = MAINSCENE.FRIEND_VIEW;
            EventDispatcher.shared().dispatchEvent(EventConst.delFriendView2);
        }
        this._super();
    },

    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(Delgate.delgate_PartnerMain);

        if (NinjaMainLayer.needUpdate)
        {
            EventDispatcher.shared().dispatchEvent(EventConst.updateNinjaView); // 刷新伙伴界面
        } else if (this._hasEquip)
        {
            EventDispatcher.shared().dispatchEvent(EventConst.updateEquip);
            EventDispatcher.shared().dispatchEvent(EventConst.updateHero);
        }

        NinjaMainLayer.needUpdate = false;
        //        Loading.removeRes(this._herosRes);
        if (this._light_hero)
        {
            juggler.remove(this._light_hero);
        }
        if (this._light_btn)
        {
            juggler.remove(this._light_btn);
        }
        if (this._light_equip)
        {
            juggler.remove(this._light_equip);
        }
        if (this._effect_hun)
        {
            juggler.remove(this._effect_hun);
        }
        if (this.armatureHero)
        {
            juggler.remove(this.armatureHero);
            this.armatureHero.removeFromParent();
            this.armatureHero = null;
        }
        if (cc.sys.isNative)
        {
            //dgb.Cocos2dxFactory.destroyInstance();
        }

        if (this.bg)
            cc.eventManager.removeListeners(this.bg);

        this._herosId = null;
        this._herosRes = null;
        this.equipBtns = null;
        this.equipImgs = null;
        this.unLock_soul = null;
        this._super();
    }
});





// [Ninja Rebirth] Hệ ninja + đổi hệ sau thức tỉnh (ADR 0079). hero_type: 1 Thổ, 2 Phong, 3 Hỏa, 4 Thủy, 5 Lôi, 6 Thể (trung lập).
var NR_ELEMENT_NAME = { 1: "Thổ", 2: "Phong", 3: "Hỏa", 4: "Thủy", 5: "Lôi", 6: "Thể" };
var NR_ELEMENT_COST = 50;   // KC từ lần đổi thứ 2 — trùng ELEMENT_CHANGE_COST ở BE ninjas/index.js
function NR_heroElement(hero) {
    if (!hero) return 0;
    return (hero.getElement ? hero.getElement() : (hero.element || (hero.config && hero.config.hero_type))) || 0;
}
function NR_elementOpts(hero) {
    var out = [];
    var parts = String((hero && hero.element_opts) || "").split(",");
    for (var i = 0; i < parts.length; i++) {
        var n = Number(parts[i]);
        if (n > 0 && out.indexOf(n) < 0) out.push(n);
    }
    return out;
}
function NR_elementName(t) { return NR_T(NR_ELEMENT_NAME[t] || ""); }

/** Bảng chọn hệ: các icon hệ chọn được, hệ đang dùng ghi "Đang dùng"; bấm hệ khác -> xác nhận -> ChangeElement. */
var NRElementPicker = BaseLayer.extend({
    bgTouch: true,

    ctor: function(hero, opts, owner) {
        this._hero = hero;
        this._opts = opts;
        this._owner = owner;
        this._super();
    },

    initLayer: function() {
        var W = this._winsizie.width, H = this._winsizie.height;
        var cx = W / 2, cy = H / 2;
        var n = this._opts.length;
        var gap = 96;
        var panelW = Math.max(460, n * gap + 60);
        NumUnit.initScale9Sprite(cx, cy, panelW, 300, this, 2);
        NumUnit.initLabelYellow(cx, cy + 115, this, 28, NR_T("Chọn hệ ninja"));
        NumUnit.initLabel(cx, cy + 78, this, 20, this._hero.config.name + " · " + NR_T("Hệ hiện tại") + ": " + NR_elementName(NR_heroElement(this._hero)), cc.color(255, 255, 255));
        var free = !(this._hero.element_changes > 0);
        var costTxt = free ? NR_T("Lần đổi đầu tiên miễn phí") : NR_T("Mỗi lần đổi tốn %s KC").replace("%s", NR_ELEMENT_COST);
        NumUnit.initLabel(cx, cy - 112, this, 18, costTxt, free ? cc.color(120, 230, 120) : cc.color(255, 225, 150));

        var cur = NR_heroElement(this._hero);
        var x0 = cx - (n - 1) * gap / 2;
        for (var i = 0; i < n; i++) {
            var t = this._opts[i];
            var frame = "#hero_type_" + t + ".png";
            var btn = NumUnit.initButtonUI(frame, frame, this.onPick, this);
            btn.setPressedActionEnabled(true);
            btn.setScale(1.5);
            btn.setTag(t);
            btn.setPosition(x0 + i * gap, cy + 5);
            this.addChild(btn, 3);
            if (t == cur) {
                btn.setOpacity(150);
                NumUnit.initLabel(x0 + i * gap, cy - 55, this, 18, NR_T("Đang dùng"), cc.color(120, 230, 120));
            } else {
                NumUnit.initLabel(x0 + i * gap, cy - 55, this, 18, NR_elementName(t), cc.color(255, 255, 255));
            }
        }
        NumUnit.initBtnClose(cx + panelW / 2 - 10, cy + 140, this, this.onClose, 4, this);
    },

    onPick: function(sender) {
        var t = sender.getTag();
        if (t == NR_heroElement(this._hero)) { NumUnit.prompts(NR_T("Ninja đang ở hệ này")); return; }
        var free = !(this._hero.element_changes > 0);
        var msg = NR_T("Đổi sang hệ %s?").replace("%s", NR_elementName(t)) + "\n" +
            (free ? NR_T("Lần đổi đầu tiên miễn phí") : NR_T("Tốn %s KC").replace("%s", NR_ELEMENT_COST));
        var self = this;
        NumUnit.confirm(msg, function() { self.send(t); });
    },

    send: function(t) {
        var self = this;
        var heroId = this._hero.id;
        EventDispatcher.shared().addListener("ChangeElement", function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(self, "ChangeElement");
            Loading.remove();
            if (pkgReader.getPkgError(data)) return;
            NumUnit.prompts(NR_T("Đã đổi sang hệ %s").replace("%s", NR_elementName(data.data.element)));
            if (self._owner && self._owner.nrElementChanged && self._owner._hero && self._owner._hero.id == heroId)
                self._owner.nrElementChanged();
            self.onClose();
        }, this);
        Loading.add();
        Netty.shared().sendPackage("ChangeElement", [heroId, t]);
    }
});

/**
 * Bảng tăng/hạ phẩm (server/features/quality_set.js). hero = null: tất cả tướng.
 * Từng tướng: chọn phẩm rồi Áp dụng, màn tướng dựng lại. Tất cả: đặt cùng một phẩm, hoặc cộng/trừ 1 phẩm mỗi tướng.
 */
var NRQualityPicker = BaseLayer.extend({
    ctor: function(hero, info, owner) {
        this._hero = hero;
        this._info = info;
        this._owner = owner;
        this._changed = false;
        this._q = hero ? info.low : info.high;
        this._super();
        this.nrBuild();
    },

    nrBuild: function() {
        var W = 620, H = this._hero ? 420 : 450, cx = this.nrCx = WINSIZE.width / 2, cy = this.nrCy = WINSIZE.height / 2;
        NumUnit.initScale9Sprite(cx, cy, W, H, this, 2);
        var title = NumUnit.initLabelYellow(cx, cy + H / 2 - 36, this, 28, this._hero ? NR_T("Đổi phẩm") + ": " + this._hero.config.name : NR_T("Đổi phẩm tất cả tướng"));
        if (title.width > W - 120) title.setScale((W - 120) / title.width);
        this._line = NumUnit.initLabel(cx, cy + H / 2 - 72, this, 20, "", cc.color(200, 225, 255));

        // ô chọn mức phẩm: tâm nrRowY
        var y = this.nrRowY = this._hero ? cy + 60 : cy + 70;
        this.nrBtn(cx - 150, y, "-", function() { this.nrPick(this._q - 1); });
        this.nrBtn(cx + 150, y, "+", function() { this.nrPick(this._q + 1); });
        this._num = NumUnit.initLabel(cx, y - 22, this, 20, "", cc.color(255, 255, 255));

        if (this._hero) {
            this.nrBtn(cx - 185, cy - 25, NR_T("Thấp nhất"), function() { this.nrPick(this._info.min); });
            this.nrBtn(cx, cy - 25, NR_T("Phẩm gốc"), function() { this.nrPick(this._info.base); });
            this.nrBtn(cx + 185, cy - 25, NR_T("Cao nhất"), function() { this.nrPick(this._info.max); });
            this.nrBtn(cx, cy - 100, NR_T("Áp dụng"), function() { this.nrSend("set", this._q); }, true);
        } else {
            var gold = cc.color(255, 225, 120);
            NumUnit.initLabel(cx, cy + 122, this, 20, NR_T("Đặt mọi tướng về cùng một phẩm:"), gold);
            this._setBtn = this.nrBtn(cx, cy - 2, "", function() { this.nrSend("set", this._q); }, true);
            NumUnit.initLabel(cx, cy - 58, this, 20, NR_T("Hoặc đổi từng tướng so với phẩm hiện tại:"), gold);
            this.nrBtn(cx - 195, cy - 108, NR_T("Mỗi tướng -1"), function() { this.nrSend("add", -1); }, true);
            this.nrBtn(cx, cy - 108, NR_T("Về phẩm gốc"), function() { this.nrSend("restore", 0); }, true);
            this.nrBtn(cx + 195, cy - 108, NR_T("Mỗi tướng +1"), function() { this.nrSend("add", 1); }, true);
        }
        NumUnit.initLabel(cx, cy - H / 2 + 38, this, 18, NR_T("Miễn phí. Cấp, kỹ năng và đồ đang đeo được giữ nguyên."), cc.color(140, 255, 140));
        NumUnit.initBtnClose(cx + W / 2 - 10, cy + H / 2 - 10, this, this.onClose, 4, this);
        this.nrRefresh();
    },

    nrBtn: function(x, y, text, fn, big) {
        var up = big ? UiRes.button_middle_up : UiRes.button_small_blue_up, down = big ? UiRes.button_middle_down : UiRes.button_small_blue_down;
        var btn = NumUnit.initButtonUI(up, down, fn, this);
        btn.setPosition(x, y);
        this.addChild(btn, 3);
        var w = big ? 181 : 114;
        var lb = btn.nrLb = (big ? NumUnit.initLabelYellow : NumUnit.initLabelBlue)(w / 2, 32, btn, big ? 26 : 22, text);
        NR_fitLabel(lb, w - 24);
        return btn;
    },

    nrPick: function(q) {
        this._q = Math.max(this._info.min, Math.min(this._info.max, q));
        this.nrRefresh();
    },

    nrRefresh: function() {
        var i = this._info;
        if (this._img) this._img.removeFromParent();
        this._img = NumUnit.initImage(this.nrCx, this.nrRowY + 14, "#ninja_level_" + this._q + ".png", this, 3);
        if (this._setBtn) {
            this._setBtn.nrLb.setString(NR_T("Đặt về phẩm") + " " + this._q);
            NR_fitLabel(this._setBtn.nrLb, 157);
        }
        this._num.setString(NR_T("Phẩm") + " " + this._q + " / " + i.max);
        this._line.setString(this._hero
            ? NR_T("Hiện tại") + ": " + i.low + "    " + NR_T("Phẩm gốc") + ": " + i.base
            : i.count + " " + NR_T("tướng, phẩm từ") + " " + i.low + " " + NR_T("đến") + " " + i.high + "    " + NR_T("Đang chỉnh") + ": " + i.edited);
    },

    nrSend: function(mode, value) {
        var self = this;
        if (this._hero && mode === "set" && value === this._info.low) { NumUnit.prompts(NR_T("Tướng đang ở phẩm này")); return; }
        EventDispatcher.shared().addListener("NRQualitySet", function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(self, "NRQualitySet");
            Loading.remove();
            if (pkgReader.getPkgError(data)) return;
            var r = data.data;
            if (!r.changed) { NumUnit.prompts(NR_T("Không có tướng nào thay đổi")); return; }
            self._changed = true;
            self._info = r;
            if (self._hero) {
                NumUnit.prompts(NR_T("Đã đổi sang phẩm") + " " + r.low);
                self.onClose();
            } else {
                NumUnit.prompts(NR_T("Đã đổi phẩm") + " " + r.changed + " " + NR_T("tướng"));
                self.nrRefresh();
            }
        }, this);
        Loading.add();
        Netty.shared().sendPackage("NRQualitySet", [this._hero ? this._hero.config.id : 0, mode, value]);
    },

    onClose: function() {
        var owner = this._owner, hero = this._hero, changed = this._changed;
        this._changed = false;
        this.removeFromParent(true);
        if (!changed) return;
        if (hero) NRQualityPicker.reload(owner);
        else EventDispatcher.shared().dispatchEvent("nr_hero_reset", {});   // NinjaMainView dựng lại danh sách
    },

    onExit: function() {
        EventDispatcher.shared().removeListenerByDelgate(this, "NRQualitySet");
        this._super();
    }
});

NRQualityPicker.open = function(hero, owner) {
    var key = NRQualityPicker;
    EventDispatcher.shared().removeListenerByDelgate(key, "NRQualityInfo");
    EventDispatcher.shared().addListener("NRQualityInfo", function(cmd, data) {
        EventDispatcher.shared().removeListenerByDelgate(key, "NRQualityInfo");
        Loading.remove();
        if (pkgReader.getPkgError(data)) return;
        cc.director.getRunningScene().addChild(new NRQualityPicker(hero, data.data, owner), 90);
    }, key);
    Loading.add();
    Netty.shared().sendPackage("NRQualityInfo", [hero ? hero.config.id : 0]);
};

// Dựng lại màn chi tiết tướng (kỹ năng, nhẫn thuật, chỉ số, hình đều đổi theo phẩm) và danh sách phía sau
NRQualityPicker.reload = function(partner) {
    var parent = partner && partner.getParent();
    if (!parent) return;
    var z = partner.getLocalZOrder(), index = partner._index, heros = [];
    for (var i = 0; i < partner._heros.length; i++) heros.push(partner._heros[i].link ? partner._heros[i].link.getUnzipObj() : partner._heros[i]);
    var again = mapMainIsAgain;
    mapMainIsAgain = false;
    NinjaMainLayer.lastHeroId = 0;
    NinjaMainLayer.lastEquip = null;
    NinjaMainLayer.lastEquipIndex = 0;
    NinjaMainLayer.needUpdate = true;       // onExit của màn tướng báo danh sách dựng lại
    partner.removeFromParent(true);
    parent.addChild(new PartnerMain(heros, index), z);
    mapMainIsAgain = again;
};
