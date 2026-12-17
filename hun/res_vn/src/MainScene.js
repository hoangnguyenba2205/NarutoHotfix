// NR_PATCH
/**
 * Created by Administrator on 2014/5/14.
 */

// NR: sảnh Noel tuyết phủ (ảnh làm từ chính ảnh sảnh: res/character/*_lobby_noel + res/lobby_noel). Bật theo sự kiện
// Giáng Sinh: server gửi nr_noel_lobby = 1 trong PlayerInfo khi Vòng quay Giáng Sinh (9004) đang mở (web Admin > Sự kiện);
// tắt sự kiện thì lần vào game sau về sảnh thường.
var NrNoelLobby = {
    live: false, // LoginLogic: PlayerInfo.nr_noel_lobby
    _orig: null, // khung ảnh gốc đã thay (tắt sự kiện trong phiên thì trả lại)
    on: function() {
        return !!NrNoelLobby.live;
    },
    // tên skeleton / texture của toà nhà động -> bản Noel
    res: function(name) {
        return NrNoelLobby.on() ? name + "_lobby_noel" : name;
    },
    // khung ảnh nền + toà nhà tĩnh: thay bằng ảnh Noel nguyên tấm (giữ cỡ gốc nên vị trí không đổi)
    FRAMES: {
        "scene_sky.jpg": "scene_sky_noel.png", "scene_mountain.png": "scene_mountain_noel.png",
        "mainbg_land_1.png": "mainbg_land_1_noel.png", "mainbg_land_2.png": "mainbg_land_2_noel.png",
        "mainbg_grass_1.png": "mainbg_grass_1_noel.png", "mainbg_grass_2.png": "mainbg_grass_2_noel.png",
        "mainbg_school.png": "mainbg_school_noel.png", "mainbg_fight.png": "mainbg_fight_noel.png",
        "mainbg_mail.png": "mainbg_mail_noel.png", "mainbg_mission.png": "mainbg_mission_noel.png",
        "mainbg_shadow.png": "mainbg_shadow_noel.png", "mainbg_shop.png": "mainbg_shop_noel.png",
        "mainbg_shenmi.png": "mainbg_shenmi_noel.png", "mainbg_boren.png": "mainbg_boren_noel.png"
    },
    applyFrames: function() {
        var name;
        if (!NrNoelLobby.on()) {
            if (NrNoelLobby._orig) { // sự kiện vừa tắt mà app chưa tắt: trả khung gốc
                for (name in NrNoelLobby._orig)
                    cc.spriteFrameCache.addSpriteFrame(NrNoelLobby._orig[name], name);
                NrNoelLobby._orig = null;
            }
            return;
        }
        var save = !NrNoelLobby._orig;
        if (save)
            NrNoelLobby._orig = {};
        for (name in NrNoelLobby.FRAMES) {
            var tex = cc.textureCache.addImage("res/lobby_noel/" + NrNoelLobby.FRAMES[name]);
            if (!tex)
                continue;
            var old = cc.spriteFrameCache.getSpriteFrame(name);
            if (save && old) {
                if (old.retain) old.retain(); // JSB: giữ khung gốc khi bị thay trong cache
                NrNoelLobby._orig[name] = old;
            }
            var s = tex.getContentSize();
            cc.spriteFrameCache.addSpriteFrame(new cc.SpriteFrame(tex, cc.rect(0, 0, s.width, s.height)), name);
        }
    },
    // tuyết rơi phủ màn: 2 lớp hạt (xa nhỏ chậm / gần to nhanh) + thỉnh thoảng một bông tuyết 6 cánh xoay;
    // vuốt sảnh qua lại: gió thổi nghiêng tuyết theo hướng vuốt rồi lặng dần; chạm / kéo ngón tay: toé tuyết lấp lánh
    decorate: function(scene, scrollView, innerWidth) {
        if (!NrNoelLobby.on() || typeof cc.ParticleSystem !== "function")
            return;
        var tex = function(f) { return cc.textureCache.addImage("res/lobby_noel/" + f); };
        var dot = tex("snow_particle.png"), flake = tex("snowflake.png"), star = tex("sparkle.png");
        var W = WINSIZE.width, H = WINSIZE.height;
        var mk = function(n, t) {
            var p = new cc.ParticleSystem(n);
            if (t)
                p.setTexture(t);
            p.setEmitterMode(cc.ParticleSystem.MODE_GRAVITY);
            p.setPositionType(cc.ParticleSystem.TYPE_FREE);
            return p;
        };
        var rain = function(n, t, size, sizeVar, speed, life, rate, alpha, spin) {
            var p = mk(n, t);
            p.setDuration(-1);
            p.setPosition(W / 2, H + 20);
            p.setPosVar(cc.p(W / 2 + 160, 0));
            p.setAngle(-90);
            p.setAngleVar(10);
            p.setSpeed(speed);
            p.setSpeedVar(speed * 0.35);
            p.setGravity(cc.p(0, -6));
            p.setLife(life);
            p.setLifeVar(life * 0.25);
            p.setStartSize(size);
            p.setStartSizeVar(sizeVar);
            p.setEndSize(-1);
            p.setStartSpin(0);
            p.setStartSpinVar(spin);
            p.setEndSpin(0);
            p.setEndSpinVar(spin * 2);
            p.setStartColor(cc.color(255, 255, 255, alpha));
            p.setStartColorVar(cc.color(0, 0, 0, 30));
            p.setEndColor(cc.color(255, 255, 255, alpha));
            p.setEndColorVar(cc.color(0, 0, 0, 0));
            p.setEmissionRate(rate);
            scene.addChild(p, 3);
            return p;
        };
        var far = rain(150, dot, 5, 3, 26, 16, 10, 160, 0);      // xa: nhỏ, chậm, mờ
        var near = rain(90, dot, 11, 5, 52, 10, 8, 235, 0);       // gần: to, nhanh, rõ
        var flakes = rain(8, flake, 26, 8, 58, 10, 0.55, 235, 120); // thỉnh thoảng một bông tuyết xoay
        // gió theo tốc độ vuốt sảnh
        var listener = null;
        var ticker = new (cc.Node.extend({
            onExit: function() { // rời sảnh: gỡ listener chạm (ưu tiên cố định không tự gỡ theo node)
                if (listener) { cc.eventManager.removeListener(listener); listener = null; }
                this._super();
            }
        }))();
        scene.addChild(ticker);
        var lastX = scrollView.getInnerContainer().getPositionX(), wind = 0;
        ticker.schedule(function(dt) {
            var x = scrollView.getInnerContainer().getPositionX();
            var v = dt > 0 ? (x - lastX) / dt : 0;
            lastX = x;
            var target = Math.max(-240, Math.min(240, v * 0.3));
            wind += (target - wind) * Math.min(1, dt * 3);
            far.setGravity(cc.p(wind * 0.35, -6));
            near.setGravity(cc.p(wind * 0.7, -6));
            flakes.setGravity(cc.p(wind, -6));
        }, 0);
        // chạm / kéo ngón tay: toé bông tuyết + sao lấp lánh (không nuốt thao tác chạm)
        var live = 0, last = null;
        var burst = function(pos, n, t, speed, size, additive) {
            if (live > 10)
                return;
            var p = mk(n, t);
            p.setDuration(0.08);
            p.setPosition(pos);
            p.setPosVar(cc.p(4, 4));
            p.setAngle(90);
            p.setAngleVar(180);
            p.setSpeed(speed);
            p.setSpeedVar(speed * 0.4);
            p.setGravity(cc.p(0, -140));
            p.setLife(0.75);
            p.setLifeVar(0.25);
            p.setStartSize(size);
            p.setStartSizeVar(size * 0.35);
            p.setEndSize(size * 0.2);
            p.setStartSpin(0);
            p.setStartSpinVar(180);
            p.setEndSpin(0);
            p.setEndSpinVar(360);
            p.setStartColor(cc.color(255, 255, 255, 255));
            p.setStartColorVar(cc.color(0, 0, 0, 0));
            p.setEndColor(cc.color(170, 215, 255, 0));
            p.setEndColorVar(cc.color(0, 0, 0, 0));
            p.setEmissionRate(n / 0.08);
            if (additive)
                p.setBlendAdditive(true);
            p.setAutoRemoveOnFinish(true);
            scene.addChild(p, 100);
            live++;
            ticker.runAction(cc.sequence(cc.delayTime(1.3), cc.callFunc(function() { live--; })));
        };
        // ưu tiên cố định (-5): nhận chạm trước ScrollView sảnh (ScrollView giữ chạm), không nuốt nên nút / vuốt vẫn chạy
        listener = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches: false,
            onTouchBegan: function(touch) {
                var p = touch.getLocation();
                burst(p, 10, flake, 120, 20, false);
                burst(p, 8, star, 70, 16, true);
                last = p;
                return true;
            },
            onTouchMoved: function(touch) {
                var p = touch.getLocation();
                if (!last || cc.pDistance(p, last) > 30) {
                    burst(p, 5, star, 40, 13, true);
                    last = p;
                }
            },
            onTouchEnded: function() { last = null; },
            onTouchCancelled: function() { last = null; }
        });
        cc.eventManager.addListener(listener, -5);
    }
};

var tagMain = {
    PLAYER_ICON: 8,
    LANTERN_FLOOR: 9,
    NINJA_MAIN_LAYER: 10,
    BAG_MAIN_LAYER: 11,
    PET_MAIN_LAYER: 12,
    HONOR_MAIN_LAYER: 13,
    MISSION_MAIN_LAYER: 13,
    MAP_MAIN_LAYER: 14,
    DROP_MENU: 15,
    ABOARD_LAYER: 20
};

var MAINSCENE = {
    currentViewStatus: null,   // 当前打开的界面

    FIGHT_AREA_VIEW: 0,        // 战斗 pve
    TRAIN_VIEW: 1,             // 狩猎森林
    TRIALS_VIEW: 2,            // 忍者试炼
    WORLD_VIEW: 3,             // 忍者争霸
    ARENA_LIMITED_VIEW: 23,    // independent return route after Limited replay
    PK_VIEW: 4,                // 竞技场 pk
    NINJA_VIEW: 5,             // 伙伴界面
    TAILS_VIEW: 6,             // 尾兽
    FRIEND_VIEW: 7,            // 友情
    MINERAL_VIEW: 8,           // 忍者据点
    WAR_VIEW: 9,               // 公会战界面
    TREASURE_VIEW: 10,           // 秘宝商店
    GODSHOP_VIEW: 11,            // 六道商人
    UINION_VIEW: 12,             // 公会界面
    MISSION_VIEW: 13,            // 忍者任务
    BEAST_VIEW: 14,              // 尾兽讨伐
    SHADOW_VIEW: 15,             // 影之竞技场
    SCHOOL_VIEW: 16,             // 忍者学院
    LOSTTOWER_VIEW: 17,          // 失落之塔
    BOREN_VIEW: 18,               // 博人商店
    CROSS_SHADOW: 19,            // 跨服影子竞技场
    NOENDTOWER_VIEW: 20,         // 无尽之塔
    NOENDTOWER_EX: 21,         // 无尽之塔扩展
    CROSS_WAR_VIEW: 22         // 跨服工会
};

var MainSceneLayer = cc.Layer.extend({

    drop_menu: null,
    _scene_sky: null,    // 天空图

    mark_sign_in: null,  // 签到红点标记
    mark_box: null,      // 宝箱红点标记
    mark_mail: null,     // 邮箱红点标记
    mark_chat: null,     // 聊天红点标记
    mark_active: null,   // 活动红点标记

    txt_lv: null,        // 玩家等级
    txt_vip: null,       // 玩家vip等级
    txt_vip_floor: null, // 玩家vip等级底
    txt_name: null,      // 玩家昵称
    txt_gold: null,      // 金币数
    txt_sp: null,        // 体力数
    txt_stone: null,     // 钻石数
    txt_sp_time: null,   // 体力回复时间
    txt_time_all: null,  // 体力回复全部时间
    txt_time_now: null,  // 当前时间
    txt_sp_buy_times: null,// 购买体力次数文本
    txt_sp_max: null,    // 体力已满
    txt_sp_gap: null,    // 恢复时间间隔
    spBg: null,          // sp恢复背景
    spBgNode: null,      // sp隐身背景
    _sp_floor: null,     // 上排sp背景
    _sp_waiting: null,   // sp等待更新中
    _sp_buy_times: 0,    // 购买体力次数

    main_area: null,     // 主线任务
    forest_area: null,   // 狩猎森林
    tower_area: null,    // 忍者试炼
    war_area: null,      // 忍界争霸
    mail_area: null,     // 信箱
    shop_area: null,     // 忍者商店
    pk_area: null,       // 竞技场 PK
    shadow_pk_area: null,  // 影之竞技场
    box_area: null,      // 秘宝
    shop_liudao: null, // 六道
    mineral: null,     // 忍者据点
    losttower: null,   // 失落之塔
    monster_area: null,  // 尾兽
    union_area: null,    // 公会
    school_area: null,   // 忍者学院
    shop_bo: null,       // 博人商店

    bo_name: null,
    mail_name: null,
    main_name: null,
    box_name: null,
    shop_name: null,
    pk_name: null,
    shadow_pk_name: null,
    trials_name: null,
    forest_name: null,
    beast_name: null,
    war_name: null,
    monster_name: null,
    myster_name: null,
    liudao_name: null,
    union_name: null,
    mineral_name: null,
    losttower_name: null,
    mission_name: null,
    school_name: null,

    // 锁 图片
    forest_lock: null,
    beast_lock: null,
    trials_lock: null,
    mineral_lock: null,
    war_lock: null,
    pk_lock: null,
    shadow_lock: null,
    union_lock: null,
    liudao_lock: null,
    myster_lock: null,
    monster_lock: null,
    mission_lock: null,
    school_lock: null,
    losttower_lock: null,
    bo_lock: null,

    TYPE_NONE: 0,
    TYPE_NINJA: 1,
    TYPE_BAG: 2,
    TYPE_PET: 3,
    TYPE_HONOR: 4,
    TYPE_MISSION: 5,

    popupTag: 250,       // 主弹窗 tag
    tag_select: 0,
    spTime: 0,         // rpc上一次sp时间

    _lantern_mask: null, // 跑马灯的遮罩
    _lantern_floor: null,// 跑马灯的底
    _lanterns: null,     // 所有跑马灯内容
    _lanternSys: null,   // 系统跑马灯内容
    _isLanterning: false,// 跑马灯正在播放

    speed_village: 1.0,  // 背景移动速度
    speed_mountain: 0.5,
    //speed_hill:0.3,
    speed_sea: 0.3,
    speed_sky: 0.1,
    speed_top: 1.0,

    chatView: null,
    btn_chat: null,
    menu_chat: null,
    isOpenChat: false,
    _old_gold: 0,            // 上次金币数
    _old_stone: 0,           // 上次钻石数

    scrollView: null,
    posNow: null,          // 当前点击坐标
    isMoving: false,       // scrollview 在移动
    onArea: 0,             // 当前选中的建筑
    _player_icon: 0,       // 当前人物头像id
    _effect_recharge: null,  // 充值特效
    _effect_activity: null,  // 充值特效
    btn_gift: null,          // 首充礼包
    btn_lvup: null,          // 升级礼包
    _lvReward: null,        // 升级礼包 当前数据
    _canGet: false,         // 升级礼包 可领取
    _gots: null,
    menu_main: null,
    isOpenQuit: false,   //是否打开回退界面
    layer_top: null,

    scene_land_1: null,
    scene_land_2: null,

    ctor: function() {
        this._super();
        Loading.addPlist(res_main);
        ActivityDataManager.instance().getActiveData()
    },

    onEnter: function() {
        this._super();
        this.initBg();
        this.initPlayer();
        this.initMenu();
        this.initView();
        this.initSp();
        this.initLantern();
        try {
            var nrVf = (typeof NR_HOT_DIR !== "undefined" && NR_HOT_DIR) ? NR_HOT_DIR + "project.manifest" : "res/project.manifest";
            var nrVer = JSON.parse(jsb.fileUtils.getStringFromFile(nrVf)).version;
            var nrVl = new cc.LabelTTF("v" + nrVer, "Arial", 16);
            nrVl.setAnchorPoint(0, 0); nrVl.setPosition(6, 4); nrVl.setColor(cc.color(220, 220, 220)); nrVl.setOpacity(170);
            this.addChild(nrVl, 9999);
        } catch (e) { cc.log("nr version label: " + e); }
        this.schedule(this.update);

        Game.startHeartBeat();
        Game.kickOut();
        Game.watchMaintenance();   // bảo trì: báo và về màn đăng nhập thay vì kết nối lại mãi

        var _this = this;

        // 告知服务器 退出战斗
        gameGuide.setGuideResult("enterFight", 0);

        // 监听队伍升级
        this.teamLevelUpdateFrame();
        EventDispatcher.shared().addListener(EventConst.updateTeamLevel, this.teamLevelUpdateFrame, this);

        // 监听跳过新手引导（跳过后scrollView状态）
        EventDispatcher.shared().addListener(EventConst.skipGuide, function() {
            if (GameGuideStep == 1 || GameGuideStep == 2 || GameGuideStep == 4 || GameGuideStep == 5)
                _this.scrollView.setDirection(ccui.ScrollView.DIR_VERTICAL);
            else
                _this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        }, this);


        // 新手引导
        if (GameGuideStep == 1 || GameGuideStep == 2 || GameGuideStep == 4 || GameGuideStep == 5)
        {
            if (GameGuideStep == 1)
            {
                gameGuide.onGuide(GameGuideStep, this.box_area);
            } else if (GameGuideStep == 2)
            {
                gameGuide.onGuide(GameGuideStep, this.box_area);
            } else if (GameGuideStep == 4)
            {
                gameGuide.onGuide(GameGuideStep, this.main_area);
            } else if (GameGuideStep == 5)
            {
                gameGuide.onGuide(GameGuideStep, this.main_area);
            }
            this.scrollView.setDirection(ccui.ScrollView.DIR_VERTICAL);
        }
        else if (GameGuideStep == 6)
        {// && (Cache.currentSdkName == "yijie" || Cache.currentSdkName == "biantai" || Cache.currentSdkName == "luandou" || Cache.currentSdkName == "luandou02" || Cache.currentSdkName == "luandouios" || Cache.currentSdkName == "luandouiosn")) {
            gameGuide.onGuide(GameGuideStep, null);
            this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        }
        else if (GameGuideStep == 7 || GameGuideStep == 9 || GameGuideStep == 11)
        {
            gameGuide.onGuide(GameGuideStep, this.menu_main);
            this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        }
        else
        {
            this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        }


        EventDispatcher.shared().addListener(EventConst.guide, function(cmd, data) {
            gameGuide.onGuideCallHero(0, _this.menu_main);
        }, Delgate.delgate_MainScene);

        EventDispatcher.shared().addListener(EventConst.biantaiGuide, function(cmd, data) {
            GameGuideStep = 7;
            gameGuide.onGuide(GameGuideStep, _this.menu_main);
            _this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        }, Delgate.delgate_MainScene);

        //充值成功返回
        EventDispatcher.shared().addListener(SVRCMD.RechargeSuccess, function(cmd, result) {
            var errorcode = pkgReader.getPkgError(result);
            if (errorcode)
            {
                return;
            }
            NumUnit.prompts(LANSTR.rechargesucc);
            EventDispatcher.shared().dispatchEvent(EventConst.rechargeSuccessUpdate);
        }, this);

        Game.addAndroidExitPanel(this); //增加回退键监听

        //五星奖励监听
        if (gamePlayer.fiveStartCacheData != null)
        {
            var errorcode = pkgReader.getPkgError(gamePlayer.fiveStartCacheData);
            if (errorcode)
            {
                return;
            }

            var layer = new ExchangeRewardView(gamePlayer.fiveStartCacheData.data.items, LANSTR.MainScene_fivestar);
            this.addChild(layer, tagMain.ABOARD_LAYER);

            gamePlayer.fiveStartCacheData = null;
        } else
        {
            // 五星奖励监听
            EventDispatcher.shared().addListener(SVRCMD.FiveStar, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.FiveStar);
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    return;
                }

                var layer = new ExchangeRewardView(data.data.items, LANSTR.MainScene_fivestar);
                this.addChild(layer, tagMain.ABOARD_LAYER);
            }, this);
        }


        //显示悬浮窗口
        if (cc.sys.isNative && Cache.isUseSdk)
        {
            SdkManager.instance().showFloatBox();
            SdkManager.instance().sendGameRole();
        }

        this.scene_land_1.texture.setAliasTexParameters();
        this.scene_land_2.texture.setAliasTexParameters();
    },

    teamLevelUpdateFrame: function() {
        // 更新主场景图标名颜色和图标
        if (gamePlayer.team_lv >= ConfigGlobalVar.ARENA_OPEN_LV && this.pk_name)
        {
            this.pk_name.setColor(cc.color.YELLOW);
            if (this.pk_lock)
                this.pk_lock.setVisible(false);
        }

        // NR: lên cấp là gỡ khoá ngay (trước đây đoạn này bị tắt: Học viện / Lôi Đài / Shop Boruto vẫn hiện ổ khoá tới khi
        // thoát game vào lại, dù bấm vào được vì nút kiểm tra cấp hiện tại)
        if (gamePlayer.team_lv >= ConfigGlobalVar.SCHOOL_OPEN_LV && this.school_name)
        {
            this.school_name.setColor(cc.color.YELLOW);
            if (this.school_lock)
                this.school_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.DARK_ARENA_OPEN_LV && this.shadow_pk_name)
        {
            this.shadow_pk_name.setColor(cc.color.YELLOW);
            if (this.shadow_lock)
                this.shadow_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= 90 && this.bo_name) // Shop Boruto: cấp 90 (goBoRen)
        {
            this.bo_name.setColor(cc.color.YELLOW);
            if (this.bo_lock)
                this.bo_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.CS_DARK_ARENA_OPEN_LV && this.cs_name) // cổng Đấu Trường LSV
        {
            if (this.cs_shadow_lock)
                this.cs_shadow_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.SHOULIE_OPEN_LV && this.forest_name)
        {
            this.forest_name.setColor(cc.color.YELLOW);
            if (this.forest_lock)
                this.forest_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.BEAST_FIGHT_OPEN_LV && this.beast_name)
        {
            this.beast_name.setColor(cc.color.YELLOW);
            if (this.beast_lock)
                this.beast_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.BEAST_OPEN_LV && this.monster_name)
        {
            this.monster_name.setColor(cc.color.YELLOW);
            if (this.monster_lock)
                this.monster_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.RENZHE_SHILIAN_OPEN_LV && this.trials_name)
        {
            this.trials_name.setColor(cc.color.YELLOW);
            if (this.trials_lock)
                this.trials_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.NINJA_FIGHT_OPEN_LV && this.war_name)
        {
            this.war_name.setColor(cc.color.YELLOW);
            if (this.war_lock)
                this.war_lock.setVisible(false);
        }

        // if(gamePlayer.team_lv >= ConfigGlobalVar.MYSTERY_SHOP_OPEN_LV && this.myster_name) {
        //    this.myster_name.setColor(cc.color.YELLOW);
        //    if(this.myster_lock)
        //        this.myster_lock.setVisible(false);
        // }

        if (gamePlayer.team_lv >= ConfigGlobalVar.TASK_OPEN_LV && this.mission_name)
        {
            this.mission_name.setColor(cc.color.YELLOW);
            if (this.mission_lock)
                this.mission_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.LIUDAO_SHOP_OPEN_LV && this.liudao_name)
        {
            this.liudao_name.setColor(cc.color.YELLOW);
            if (this.liudao_lock)
                this.liudao_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.GROUP_OPEN_LV && this.union_name)
        {
            this.union_name.setColor(cc.color.YELLOW);
            if (this.union_lock)
                this.union_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.TREASURE_OPEN_LV && this.mineral_name)
        {
            this.mineral_name.setColor(cc.color.YELLOW);
            if (this.mineral_lock)
                this.mineral_lock.setVisible(false);
        }

        if (gamePlayer.team_lv >= ConfigGlobalVar.TOWER_OPEN_LV && this.losttower_name)
        {
            this.losttower_name.setColor(cc.color.YELLOW);
            if (this.losttower_lock)
                this.losttower_lock.setVisible(false);
        }

        // if(gamePlayer.team_lv >= 60 && this.bo_name) {
        //    this.bo_name.setColor(cc.color.YELLOW);
        //    if(this.bo_lock)
        //        this.bo_lock.setVisible(false);
        // }
    },

    update: function(dt) {
        juggler.update(dt);
        departJuggler.update(dt);
        this.updateZhuanPanPos()
    },

    // 四层移动背景
    initBg: function() {
        // Atlas main_scene không có khoảng đệm: thu khung 1px để hết vạch dọc ở mép toà nhà
        var bgFrames = [];
        for (var key in resPlist) bgFrames.push(resPlist[key]);
        NumUnit.fixAtlasBleed("mainbg_school.png", bgFrames);
        NrNoelLobby.applyFrames();

        var layer_sky = cc.Layer.create();
        this.addChild(layer_sky, 0);

        //        var layer_hill = cc.Layer.create();
        //        this.addChild(layer_hill, 1);

        var layer_sea = cc.Layer.create();
        this.addChild(layer_sea, 1);

        var layer_top = this.layer_top = cc.Layer.create();
        this.addChild(layer_top, 4);

        var scene_land = cc.Node.create();
        // var aa = cc.textureCache.getTextureForKey("mainbg_land_1.png");
        this.scene_land_1 = NumUnit.initImage(0, 0, resPlist.mainbg_land_1, scene_land, 0, 0, 0);
        this.scene_land_2 = NumUnit.initImage(this.scene_land_1.width - 2, 0, resPlist.mainbg_land_2, scene_land, 0, 0, 0);
        var villageOffX = (WINSIZE.width - this.scene_land_1.width - this.scene_land_2.width + 2) / 2;


        var scene_sky = this._scene_sky = NumUnit.initImage(WINSIZE.width / 2 - villageOffX * this.speed_sky, WINSIZE.height, resPlist.scene_sky, layer_sky, 0, 0.5, 1);
        //var scene_hill = NumUnit.initImage(WINSIZE.width / 2 - villageOffX * this.speed_hill, 450, resPlist.scene_hill, layer_hill, 0, 0.5, 0);
        var scene_sea = NumUnit.initImage(WINSIZE.width / 2 - villageOffX * this.speed_sea, 120, resPlist.scene_mountain, layer_sea, 0, 0.5, 0);

        //        this.addCloud(layer_sea, 100, 1);
        //        this.addCloud(layer_sea, 1000, 2);

        //        var grass_up1 = NumUnit.initImage(0 - villageOffX * this.speed_top, 0, resPlist.mainbg_grass_1, layer_top, 0, 0.5, 0);
        //        var grass_up2 = NumUnit.initImage(1500- villageOffX * this.speed_top, 0, resPlist.mainbg_grass_2, layer_top, 0, 0.5, 0);

        //        var cloud_up = NumUnit.initImage(900 - villageOffX * this.speed_top, WINSIZE.height, resPlist.cloud_up, layer_top, 0, 0.5, 1);
        //        var cloud_up1 = NumUnit.initImage(-600- villageOffX * this.speed_top, WINSIZE.height, resPlist.cloud_up, layer_top, 0, 0.5, 1);
        //        var cloud_up2 = NumUnit.initImage(100- villageOffX * this.speed_top, WINSIZE.height, resPlist.cloud_up, layer_top, 0, 0.5, 1);
        //        var cloud_up3 = NumUnit.initImage(1800 - villageOffX * this.speed_top, WINSIZE.height, resPlist.cloud_up, layer_top, 0, 0.5, 1);
        //        var cloud_down = NumUnit.initImage(900 - villageOffX * this.speed_top, 0, resPlist.cloud_down, layer_top, 0, 0.5, 0);
        //        var cloud_down1 = NumUnit.initImage(-600 - villageOffX * this.speed_top, 0, resPlist.cloud_down, layer_top, 0, 0.5, 0);
        //        var cloud_down2 = NumUnit.initImage(100- villageOffX * this.speed_top, 0, resPlist.cloud_down, layer_top, 0, 0.5, 0);
        //        var cloud_down3 = NumUnit.initImage(1800 - villageOffX * this.speed_top, 0, resPlist.cloud_down, layer_top, 0, 0.5, 0);

        // 坐标调整
        layer_sky.x = villageOffX * this.speed_sky;
        //layer_hill.x = villageOffX * this.speed_hill;
        layer_sea.x = villageOffX * this.speed_sea;
        layer_top.x = villageOffX * this.speed_top;

        var _this = this;

        this.scrollView = ccui.ScrollView.create();
        this.scrollView.addNode(scene_land, 3);

        this.scrollView.setDirection(ccui.ScrollView.DIR_HORIZONTAL);
        // 可视区域大小
        this.scrollView.setSize(cc.size(WINSIZE.width, WINSIZE.height));
        // 总区域大小
        this.scrollView.setInnerContainerSize(cc.size(this.scene_land_1.width + this.scene_land_2.width - 2, WINSIZE.height));
        // 设置惯性运动
        //        this.scrollView.setInertiaScrollEnabled(true);
        // 设置回弹效果
        //        this.scrollView.setBounceEnabled(true);
        this.addChild(this.scrollView, 3);

        this.scrollView.getInnerContainer().setPosition(villageOffX, 0);

        this.scrollView.addEventListener(function(targe, event) {
            var point = targe.getInnerContainer().getPosition();

            //layer_hill.x = point.x * _this.speed_hill;
            layer_sky.x = point.x * _this.speed_sky;
            layer_top.x = point.x * _this.speed_top;
            layer_sea.x = point.x * _this.speed_sea;
        });

        // 最前的草
        var grass_up1 = NumUnit.initImage(200, 0, resPlist.mainbg_grass_1, this.scrollView, 6, 0, 0);
        var grass_up2 = NumUnit.initImage(1200, 0, resPlist.mainbg_grass_2, this.scrollView, 6, 0, 0);
        NrNoelLobby.decorate(this, this.scrollView, this.scene_land_1.width + this.scene_land_2.width - 2);

        // 博人商店
        this.shop_bo = NumUnit.initImage(scene_sea.width / 2 - 30, 260, resPlist.mainbg_boren, scene_sea);
        var bo_name_floor = NumUnit.initImage(this.shop_bo.x, this.shop_bo.y - this.shop_bo.height / 2 - 25, resPlist.mainbg_panel, scene_sea, 1);
        this.bo_name = NumUnit.initLabel(bo_name_floor.width / 2, bo_name_floor.height / 2, bo_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.borenshop);
        if (gamePlayer.team_lv < 90)
        {
            this.bo_lock = NumUnit.initImage(-10, bo_name_floor.height / 2, resPlist.lock, bo_name_floor);
            NumUnit.initLabelBlack(27, 22, this.bo_lock, 16, "LV" + 90);
        }

        this.cross_shadow_area = NumUnit.onEffectforever(scene_sea, scene_sea.width / 2 + 190, 340, NrNoelLobby.res("skeleton_mainscene_cs_shadow"), NrNoelLobby.res("texture_mainscene_cs_shadow"), "mainscene_cs_shadow", 1);
        this.cross_shadow_area.scale = 0.8
        if (typeof NrNoelGate !== "undefined") NrNoelGate.add(scene_sea, this.cross_shadow_area); // NR: sảnh Noel: vòng hoa + tuyết xoáy quanh cổng (nr_uionly/NrNoelGate.js)
        var cs_name_floor = NumUnit.initImage(this.cross_shadow_area.x, this.cross_shadow_area.y - this.cross_shadow_area.height / 2 - 60, resPlist.mainbg_panel, scene_sea, 1);
        // NR: tên cổng ngắn "Liên Server" (user 25/11/2026; LANSTR.cs_shadow "Đấu Trường Liên Server" dài quá bảng tên)
        var cs_name = NumUnit.initLabel(cs_name_floor.width / 2, cs_name_floor.height / 2, cs_name_floor, Cache.languageConfig.MainScene_plagueSize, NR_T("Liên Server"));
        // NR: cổng Đấu Trường LSV mở lại (user 25/11/2026) -> CrossBattleChoose: 1v1 / 7v7 liên server (Boss liên server server báo chưa mở)
        this.cs_name = cs_name;
        NumUnit.nrFitWidth(cs_name, cs_name_floor.width - 24); // tên dài (6 ngôn ngữ) lòi khỏi bảng tên -> co lại vừa bảng

        if (gamePlayer.team_lv < ConfigGlobalVar.CS_DARK_ARENA_OPEN_LV)
        {
            this.cs_shadow_lock = NumUnit.initImage(-10, cs_name_floor.height / 2 + 5, resPlist.lock, cs_name_floor);
            NumUnit.initLabelBlack(27, 22, this.cs_shadow_lock, 16, "LV" + ConfigGlobalVar.CS_DARK_ARENA_OPEN_LV);
        }



        // 信箱
        this.mail_area = this.initArea(1100, 150, resPlist.mainbg_mail, this.goEmail, this.scrollView);
        var mail_name_floor = NumUnit.initImage(this.mail_area.x, this.mail_area.y - this.mail_area.height / 2 + 10, resPlist.mainbg_panel, this.scrollView, 5);
        this.mail_name = NumUnit.initLabel(mail_name_floor.width / 2, mail_name_floor.height / 2, mail_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menumailbox, cc.color.YELLOW);

        // 忍者商店
        //this.shop_area = this.initArea(1510, 230, resPlist.mainbg_shop, this.goShopNinja, this.scrollView);
        //var shop_name_floor = NumUnit.initImage(this.shop_area.x, this.shop_area.y - this.shop_area.height/2 + 25, resPlist.mainbg_panel, this.scrollView, 5);
        //this.shop_name = NumUnit.initLabel(shop_name_floor.width/2, shop_name_floor.height/2, shop_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menuninjashop, cc.color.YELLOW);

        // 忍者学院
        this.school_area = this.initArea(1510, 250, resPlist.mainbg_school, this.goSchool, this.scrollView);
        var school_name_floor = NumUnit.initImage(this.school_area.x, this.school_area.y - this.school_area.height / 2 + 25, resPlist.mainbg_panel, this.scrollView, 5);
        this.school_name = NumUnit.initLabel(school_name_floor.width / 2, school_name_floor.height / 2, school_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menushool);
        if (gamePlayer.team_lv < ConfigGlobalVar.SCHOOL_OPEN_LV)
        {
            this.school_lock = NumUnit.initImage(-10, school_name_floor.height / 2, resPlist.lock, school_name_floor);
            NumUnit.initLabelBlack(27, 22, this.school_lock, 16, "LV" + ConfigGlobalVar.SCHOOL_OPEN_LV);
        }

        // 竞技场 PK
        //this.pk_area = this.initArea(1700, 420, resPlist.mainbg_fight, this.goPkArea, this.scrollView);
        this.pk_area = NumUnit.initImage(1700, 420, resPlist.mainbg_fight, this.scrollView, 4);
        var pk_name_floor = NumUnit.initImage(this.pk_area.x, this.pk_area.y - this.pk_area.height / 2 + 10, resPlist.mainbg_panel, this.scrollView, 5);
        this.pk_name = NumUnit.initLabel(pk_name_floor.width / 2, pk_name_floor.height / 2, pk_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menuarena);
        if (gamePlayer.team_lv < ConfigGlobalVar.ARENA_OPEN_LV)
        {
            this.pk_lock = NumUnit.initImage(-10, pk_name_floor.height / 2, resPlist.lock, pk_name_floor);
            NumUnit.initLabelBlack(27, 22, this.pk_lock, 16, "LV" + ConfigGlobalVar.ARENA_OPEN_LV);
        }

        // 影之竞技场
        this.shadow_pk_area = this.initArea(2130, 160, resPlist.mainbg_shadow, this.goShadowPkArea, this.scrollView);
        var shadow_name_floor = NumUnit.initImage(this.shadow_pk_area.x, this.shadow_pk_area.y - this.shadow_pk_area.height / 2 + 10, resPlist.mainbg_panel, this.scrollView, 5);
        this.shadow_pk_name = NumUnit.initLabel(shadow_name_floor.width / 2, shadow_name_floor.height / 2, shadow_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menushadowpk);
        if (gamePlayer.team_lv < ConfigGlobalVar.DARK_ARENA_OPEN_LV)
        {
            this.shadow_lock = NumUnit.initImage(-10, shadow_name_floor.height / 2, resPlist.lock, shadow_name_floor);
            NumUnit.initLabelBlack(27, 22, this.shadow_lock, 16, "LV" + ConfigGlobalVar.DARK_ARENA_OPEN_LV);
        }


        // 神秘商人
        //var shop_myster = this.initArea(2150, 150, resPlist.mainbg_shenmi, this.goMystery, this.scrollView);
        //var myster_name_floor = NumUnit.initImage(shop_myster.x, shop_myster.y - shop_myster.height/2, resPlist.mainbg_panel, this.scrollView, 5);
        //this.myster_name = NumUnit.initLabel(myster_name_floor.width/2, myster_name_floor.height/2, myster_name_floor, 24, LANSTR.menusecritshop);
        //if(gamePlayer.team_lv < ConfigGlobalVar.MYSTERY_SHOP_OPEN_LV) {
        //    this.myster_lock = NumUnit.initImage(-10, myster_name_floor.height/2, resPlist.lock, myster_name_floor);
        //    NumUnit.initLabelBlack(27, 22, this.myster_lock, 16, "LV" + ConfigGlobalVar.MYSTERY_SHOP_OPEN_LV);
        //}

        // 忍者任务
        var mission = this.initArea(1930, 350, resPlist.mainbg_mission, this.goMission, this.scrollView);
        mission.setScale(0.9);
        var mission_name_floor = NumUnit.initImage(mission.x, mission.y - mission.height / 2, resPlist.mainbg_panel, this.scrollView, 5);
        this.mission_name = NumUnit.initLabel(mission_name_floor.width / 2, mission_name_floor.height / 2, mission_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.mission);
        if (gamePlayer.team_lv < ConfigGlobalVar.TASK_OPEN_LV)
        {
            this.mission_lock = NumUnit.initImage(-10, mission_name_floor.height / 2, resPlist.lock, mission_name_floor);
            NumUnit.initLabelBlack(27, 22, this.mission_lock, 16, "LV" + ConfigGlobalVar.TASK_OPEN_LV);
        }

        // 秘宝
        this.box_area = NumUnit.onEffectforever(this.scrollView, 1300, 160, NrNoelLobby.res("skeleton_mainscene_treasure"), NrNoelLobby.res("texture_mainscene_treasure"), "mainscene_treasure", 4);
        var box_name_floor = NumUnit.initImage(this.box_area.x, this.box_area.y - 80, resPlist.mainbg_panel, this.scrollView, 5);
        this.box_name = NumUnit.initLabel(box_name_floor.width / 2, box_name_floor.height / 2, box_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menubookshop, cc.color.YELLOW);

        // 六道商人
        this.shop_liudao = NumUnit.onEffectforever(this.scrollView, 2120, 380, NrNoelLobby.res("skeleton_mainscene_god"), NrNoelLobby.res("texture_mainscene_god"), "mainscene_god", 4);
        var liudao_name_floor = NumUnit.initImage(this.shop_liudao.x, this.shop_liudao.y - 110, resPlist.mainbg_panel, this.scrollView, 5);
        this.liudao_name = NumUnit.initLabel(liudao_name_floor.width / 2, liudao_name_floor.height / 2, liudao_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menusixshop);
        if (gamePlayer.team_lv < ConfigGlobalVar.LIUDAO_SHOP_OPEN_LV)
        {
            this.liudao_lock = NumUnit.initImage(-10, liudao_name_floor.height / 2, resPlist.lock, liudao_name_floor);
            NumUnit.initLabelBlack(27, 22, this.liudao_lock, 16, "LV" + ConfigGlobalVar.LIUDAO_SHOP_OPEN_LV);
        }

        // 忍者据点
        this.mineral = NumUnit.onEffectforever(this.scrollView, 630, 180, NrNoelLobby.res("skeleton_mainscene_mine"), NrNoelLobby.res("texture_mainscene_mine"), "mainscene_mine", 4);
        var mineral_name_floor = NumUnit.initImage(this.mineral.x, this.mineral.y - 75, resPlist.mainbg_panel, this.scrollView, 5);
        this.mineral_name = NumUnit.initLabel(mineral_name_floor.width / 2, mineral_name_floor.height / 2, mineral_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.ninjafield);
        if (gamePlayer.team_lv < ConfigGlobalVar.TREASURE_OPEN_LV)
        {
            this.mineral_lock = NumUnit.initImage(-10, mineral_name_floor.height / 2, resPlist.lock, mineral_name_floor);
            NumUnit.initLabelBlack(27, 22, this.mineral_lock, 16, "LV" + ConfigGlobalVar.TREASURE_OPEN_LV);
        }

        // 失落之塔
        this.losttower = NumUnit.onEffectforever(this.scrollView, 150, 200, NrNoelLobby.res("skeleton_mainscene_losttower"), NrNoelLobby.res("texture_mainscene_losttower"), "mainscene_losttower", 4);
        var losttower_name_floor = NumUnit.initImage(this.losttower.x, this.losttower.y - 120, resPlist.mainbg_panel, this.scrollView, 5);
        this.losttower_name = NumUnit.initLabel(losttower_name_floor.width / 2, losttower_name_floor.height / 2, losttower_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.MainScene_losttower_txt);
        if (gamePlayer.team_lv < ConfigGlobalVar.TOWER_OPEN_LV)
        {
            this.losttower_lock = NumUnit.initImage(-10, losttower_name_floor.height / 2, resPlist.lock, losttower_name_floor);
            NumUnit.initLabelBlack(27, 22, this.losttower_lock, 16, "LV" + ConfigGlobalVar.TOWER_OPEN_LV);
        }

        // 公会
        this.union_area = NumUnit.onEffectforever(this.scrollView, 1780, 180, NrNoelLobby.res("skeleton_mainscene_union"), NrNoelLobby.res("texture_mainscene_union"), "mainscene_union", 4);
        var union_name_floor = NumUnit.initImage(this.union_area.x - 10, this.union_area.y - 100, resPlist.mainbg_panel, this.scrollView, 5);
        this.union_name = NumUnit.initLabel(union_name_floor.width / 2, union_name_floor.height / 2, union_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menuguild);
        if (gamePlayer.team_lv < ConfigGlobalVar.GROUP_OPEN_LV)
        {
            this.union_lock = NumUnit.initImage(-10, union_name_floor.height / 2, resPlist.lock, union_name_floor);
            NumUnit.initLabelBlack(27, 22, this.union_lock, 16, "LV" + ConfigGlobalVar.GROUP_OPEN_LV);
        }

        // 主线任务
        this.main_area = NumUnit.onEffectforever(this.scrollView, 900, 210, NrNoelLobby.res("skeleton_mainscene_main"), NrNoelLobby.res("texture_mainscene_main"), "mainscene_main", 4);
        var main_name_floor = NumUnit.initImage(this.main_area.x, this.main_area.y - 90, resPlist.mainbg_panel, this.scrollView, 5);
        this.main_name = NumUnit.initLabel(main_name_floor.width / 2, main_name_floor.height / 2, main_name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menuquest, cc.color.YELLOW);

        // 忍者试炼
        this.tower_area = NumUnit.onEffectforever(this.scrollView, 480, 410, NrNoelLobby.res("skeleton_mainscene_tower"), NrNoelLobby.res("texture_mainscene_tower"), "mainscene_tower", 4);
        var name_floor2 = NumUnit.initImage(this.tower_area.x, this.tower_area.y - 100, resPlist.mainbg_panel, this.scrollView, 5);
        this.trials_name = NumUnit.initLabel(name_floor2.width / 2, name_floor2.height / 2, name_floor2, Cache.languageConfig.MainScene_plagueSize, LANSTR.menupractis);
        if (gamePlayer.team_lv < ConfigGlobalVar.RENZHE_SHILIAN_OPEN_LV)
        {
            this.trials_lock = NumUnit.initImage(- 10, name_floor2.height / 2, resPlist.lock, name_floor2);
            NumUnit.initLabelBlack(27, 22, this.trials_lock, 16, "LV" + ConfigGlobalVar.RENZHE_SHILIAN_OPEN_LV);
        }

        // 狩猎森林
        this.forest_area = NumUnit.onEffectforever(this.scrollView, 400, 180, NrNoelLobby.res("skeleton_mainscene_tree"), NrNoelLobby.res("texture_mainscene_tree"), "mainscene_tree", 4);
        var name_floor = NumUnit.initImage(this.forest_area.x, this.forest_area.y - 90, resPlist.mainbg_panel, this.scrollView, 5);
        this.forest_name = NumUnit.initLabel(name_floor.width / 2, name_floor.height / 2, name_floor, Cache.languageConfig.MainScene_plagueSize, LANSTR.menuwoods);
        if (gamePlayer.team_lv < ConfigGlobalVar.SHOULIE_OPEN_LV)
        {
            this.forest_lock = NumUnit.initImage(- 10, name_floor.height / 2, resPlist.lock, name_floor);
            NumUnit.initLabelBlack(27, 22, this.forest_lock, 16, "LV" + ConfigGlobalVar.SHOULIE_OPEN_LV);
        }

        // 尾兽讨伐
        this.beast_area = NumUnit.onEffectforever(this.scrollView, 230, 370, NrNoelLobby.res("skeleton_tails_9"), NrNoelLobby.res("texture_tails_9"), "effect_tails_9", 4);
        this.beast_area.setScale(0.4);
        var name_floor3 = NumUnit.initImage(this.beast_area.x, this.beast_area.y - 20, resPlist.mainbg_panel, this.scrollView, 5);
        this.beast_name = NumUnit.initLabel(name_floor3.width / 2, name_floor3.height / 2, name_floor3, Cache.languageConfig.MainScene_plagueSize, LANSTR.menubeast);
        if (gamePlayer.team_lv < ConfigGlobalVar.BEAST_FIGHT_OPEN_LV)
        {
            this.beast_lock = NumUnit.initImage(- 10, name_floor3.height / 2, resPlist.lock, name_floor3);
            NumUnit.initLabelBlack(27, 22, this.beast_lock, 16, "LV" + ConfigGlobalVar.BEAST_FIGHT_OPEN_LV);
        }

        // 忍界争霸
        this.war_area = NumUnit.onEffectforever(this.scrollView, 700, 460, NrNoelLobby.res("skeleton_mainscene_door"), NrNoelLobby.res("texture_mainscene_door"), "mainscene_door", 4);
        var name_floor1 = NumUnit.initImage(this.war_area.x, this.war_area.y - 60, resPlist.mainbg_panel, this.scrollView, 5);
        this.war_name = NumUnit.initLabel(name_floor1.width / 2, name_floor1.height / 2, name_floor1, Cache.languageConfig.MainScene_plagueSize, LANSTR.menucrusade);
        if (gamePlayer.team_lv < ConfigGlobalVar.NINJA_FIGHT_OPEN_LV)
        {
            this.war_lock = NumUnit.initImage(- 10, name_floor1.height / 2, resPlist.lock, name_floor1);
            NumUnit.initLabelBlack(27, 22, this.war_lock, 16, "LV" + ConfigGlobalVar.NINJA_FIGHT_OPEN_LV);
        }

        // 尾兽
        var tail_area = NumUnit.onEffectforever(this.scrollView, 2350, 340, NrNoelLobby.res("skeleton_mainscene_tails"), NrNoelLobby.res("texture_mainscene_tails"), "mainscene_tails", 4);
        var tail_name = NumUnit.initImage(tail_area.x, tail_area.y - 100, resPlist.mainbg_panel, this.scrollView, 5);
        this.monster_name = NumUnit.initLabel(tail_name.width / 2, tail_name.height / 2, tail_name, Cache.languageConfig.MainScene_plagueSize, LANSTR.menufox);
        if (gamePlayer.team_lv < ConfigGlobalVar.BEAST_OPEN_LV)
        {
            this.monster_lock = NumUnit.initImage(- 10, tail_name.height / 2, resPlist.lock, tail_name);
            NumUnit.initLabelBlack(27, 22, this.monster_lock, 16, "LV" + ConfigGlobalVar.BEAST_OPEN_LV);
        }

        var onTouch = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches: false,
            onTouchBegan: function(touch, event) {
                _this.isMoving = false;
                var target = event.getCurrentTarget();

                var locationInNode = _this.posNow = target.convertToNodeSpace(touch.getLocation());
                var point = cc.p(locationInNode.x + layer_top.x * (1 - 1 / _this.speed_top), locationInNode.y); // layer_top.x 是负值 (当前坐标－两者距离差＝另一个的坐标) ??
                // 当前坐标 - 两layer距离差 + 目标layer 初始x (初始x: 目标中间时的x - 移动到最左端的距离)
                var point2 = cc.p(locationInNode.x + (layer_top.x - layer_sea.x) + (scene_sea.width / 2 - WINSIZE.width / 2 + villageOffX * _this.speed_sea), locationInNode.y);
                var rect_main = cc.rect(_this.main_area.x - 100, _this.main_area.y - 80, 200, 160);         // 主线任务
                var rect_tower = cc.rect(_this.tower_area.x - 60, _this.tower_area.y - 80, 120, 160);       // 忍者试炼
                var rect_tree = cc.rect(_this.forest_area.x - 80, _this.forest_area.y - 80, 160, 160);      // 狩猎森林
                var rect_door = cc.rect(_this.war_area.x - 60, _this.war_area.y - 60, 120, 120);            // 忍界争霸
                var rect_mine = cc.rect(_this.mineral.x - 130, _this.mineral.y - 95, 255, 200);             // 忍者据点 (vùng bấm phủ cả nhà + xe quặng + biển tên; bản gốc 160x140 chỉ trúng giữa nhà)
                var rect_treasure = cc.rect(_this.box_area.x - 70, _this.box_area.y - 70, 140, 140);        // 秘宝商店
                var rect_liudao = cc.rect(_this.shop_liudao.x - 60, _this.shop_liudao.y - 70, 120, 140);    // 六道商人
                var rect_union = cc.rect(_this.union_area.x - 100, _this.union_area.y - 80, 200, 160);      // 公会
                //var point2 = cc.p(locationInNode.x + layer_top.x * (1 - _this.speed_sea/_this.speed_top), locationInNode.y-200);
                var rect_tails = cc.rect(tail_area.x - 80, tail_area.y - 90, 160, 180);                     // 尾兽
                var rect_beast = cc.rect(_this.beast_area.x - 70, _this.beast_area.y, 140, 140);        // 尾兽讨伐
                var rect_losttower = cc.rect(_this.losttower.x - 90, _this.losttower.y - 130, 180, 220);     // 失落之塔
                var rect_pk_area = cc.rect(_this.pk_area.x - 130, _this.pk_area.y - 80, 260, 160);           // 竞技场
                var rect_boren = cc.rect(_this.shop_bo.x - 30, scene_sea.y + _this.shop_bo.y - 40, 60, 80);  // 博人商店
                var rect_cross_shadow = cc.rect(_this.cross_shadow_area.x - 50, scene_sea.y + _this.cross_shadow_area.y - 50, 100, 100);  // 跨服影子竞技场


                if (cc.rectContainsPoint(rect_main, point))
                {
                    _this.onArea = MAINSCENE.FIGHT_AREA_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_tower, point))
                {
                    _this.onArea = MAINSCENE.TRIALS_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_tree, point))
                {
                    _this.onArea = MAINSCENE.TRAIN_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_door, point))
                {
                    _this.onArea = MAINSCENE.WORLD_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_tails, point))
                {
                    _this.onArea = MAINSCENE.TAILS_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_mine, point))
                {
                    _this.onArea = MAINSCENE.MINERAL_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_treasure, point))
                {
                    _this.onArea = MAINSCENE.TREASURE_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_liudao, point))
                {
                    _this.onArea = MAINSCENE.GODSHOP_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_union, point))
                {
                    _this.onArea = MAINSCENE.UINION_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_beast, point))
                {
                    _this.onArea = MAINSCENE.BEAST_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_losttower, point))
                {
                    _this.onArea = MAINSCENE.LOSTTOWER_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_pk_area, point))
                {
                    _this.onArea = MAINSCENE.PK_VIEW;
                    return true;
                } else if (cc.rectContainsPoint(rect_boren, point2))
                {
                    _this.onArea = MAINSCENE.BOREN_VIEW;
                    return true;
                }
                else if (cc.rectContainsPoint(rect_cross_shadow, point2))
                {
                    _this.onArea = MAINSCENE.CROSS_SHADOW;
                    return true;
                }


                _this.onArea = 0;
                return false;
            },
            onTouchMoved: function(touch, event) {
                var target = event.getCurrentTarget();
                var location = target.convertToNodeSpace(touch.getLocation());
                if (Math.abs(location.x - _this.posNow.x) > 10)
                {
                    _this.isMoving = true;
                }
            },
            onTouchEnded: function(touch, event) {
                if (_this.isMoving)
                    return;
                if (_this.onArea == MAINSCENE.FIGHT_AREA_VIEW)           // 主线任务
                    _this.goFightArea();
                else if (_this.onArea == MAINSCENE.TRIALS_VIEW)          // 忍者试炼
                    _this.goTrials();
                else if (_this.onArea == MAINSCENE.TRAIN_VIEW)           // 狩猎森林
                    _this.goTrain();
                else if (_this.onArea == MAINSCENE.WORLD_VIEW)           // 忍界争霸
                    _this.goWorld();
                else if (_this.onArea == MAINSCENE.TAILS_VIEW)           // 尾兽
                    _this.goMonster();
                else if (_this.onArea == MAINSCENE.FRIEND_VIEW)          // 友情
                    _this.clickFriendship();
                else if (_this.onArea == MAINSCENE.TREASURE_VIEW)        // 秘宝商店
                    _this.goTreasureBox();
                else if (_this.onArea == MAINSCENE.MINERAL_VIEW)         // 忍者据点
                    _this.goMineral();
                else if (_this.onArea == MAINSCENE.GODSHOP_VIEW)         // 六道商人
                    _this.goLiudao();
                else if (_this.onArea == MAINSCENE.UINION_VIEW)          // 公会
                    _this.goUnion();
                else if (_this.onArea == MAINSCENE.BEAST_VIEW)           // 尾兽讨伐
                    _this.goBeast();
                else if (_this.onArea == MAINSCENE.LOSTTOWER_VIEW)       // 失落之塔
                    _this.goLostTower();
                else if (_this.onArea == MAINSCENE.PK_VIEW)              // 竞技场
                    _this.goPkArea();
                else if (_this.onArea == MAINSCENE.BOREN_VIEW)           // 博人商店
                    _this.goBoRen();
                else if (_this.onArea == MAINSCENE.CROSS_SHADOW)           // 跨服影子竞技
                    _this.goCossShadow();

            }
        });

        cc.eventManager.addListener(onTouch, layer_top);

        this.mark_box = NumUnit.initImage(box_name_floor.width - 5, box_name_floor.height - 5, UiRes.icon_red, box_name_floor);
        this.mark_box.setVisible(false);
        EventDispatcher.shared().addListener(EventConst.redMarkBox, function(cmd, data) {
            _this.mark_box.setVisible(data);
        }, Delgate.delgate_MainScene);

        this.mark_mail = NumUnit.initImage(mail_name_floor.width - 5, mail_name_floor.height - 5, UiRes.icon_red, mail_name_floor);
        this.mark_mail.setVisible(false);
    },

    // 创建 建筑
    initArea: function(xx, yy, texture, callback, targe) {
        var area = NumUnit.initButtonUI(texture, texture, callback, this);
        area.setPosition(xx, yy);
        targe.addChild(area, 4);

        return area;
    },

    // 加云
    addCloud: function(parent, xx, num) {
        var cloud = cc.Sprite.create("#scene_cloud_0" + num + ".png");
        cloud.x = xx + Math.random() * 400;
        cloud.y = 300 + Math.random() * 300;
        parent.addChild(cloud, 1);

        var s = 1750;   // 地图长度
        var p = 6;      // 速度
        var moveto = cc.MoveTo.create((s + 350 - cloud.x) / p, cc.p(s + 350, cloud.y));
        var callfun = cc.CallFunc.create(function() {
            cloud.removeFromParent();
            this.addCloud(parent, -350, num);
        }, this);

        cloud.runAction(cc.Sequence.create(moveto, callfun));
    },

    // 右上角按钮
    initMenu: function() {
        var menu_main_close = new cc.MenuItemImage(resPlist.button_menu_close, resPlist.button_menu_close);
        var menu_main_open = new cc.MenuItemImage(resPlist.button_menu_open, resPlist.button_menu_open);

        // 主按钮
        this.menu_main = cc.MenuItemToggle.create(menu_main_close, menu_main_open);
        this.menu_main.setPosition(WINSIZE.width - this.menu_main.width / 2, WINSIZE.height - 35);

        // 次按钮
        var menu_ninja = new cc.MenuItemImage(resPlist.icon_ninja, resPlist.icon_ninja, this.clickNinja, this);
        var menu_bag = new cc.MenuItemImage(resPlist.icon_bag, resPlist.icon_bag, this.clickBag, this);
        var menu_pet = new cc.MenuItemImage(resPlist.icon_pet, resPlist.icon_pet, this.clickFriendship, this);
        var menu_honor = new cc.MenuItemImage(resPlist.icon_honor, resPlist.icon_honor, this.clickHonor, this);
        var menu_mission = new cc.MenuItemImage(resPlist.icon_mission, resPlist.icon_mission, this.clickMission, this);

        this.drop_menu = new DropMenu(this.menu_main, menu_ninja, menu_bag, menu_pet, menu_honor, menu_mission);
        this.addChild(this.drop_menu, tagMain.DROP_MENU);
    },

    // NR: số trên thanh thể lực / vàng / KC lớn (vd. 1,000,149,999) tràn đè nút +: co cho vừa khoảng giữa biểu tượng và nút +
    nrFitTopBar: function() {
        var fit = function(lbl) {
            if (!lbl || !lbl.getParent()) return;
            var w = lbl.getParent().width, avail = w - 104;
            lbl.stopAllActions();
            lbl._nrK = Math.min(1, avail / Math.max(1, lbl.getContentSize().width));
            lbl.setScale(lbl._nrK);
            lbl.x = w / 2;
        };
        fit(this.txt_gold);
        fit(this.txt_stone);
        if (this.txt_sp && this.txt_sp[0] && this.txt_sp[0].getParent()) {
            var a = this.txt_sp[0], b = this.txt_sp[1], w = a.getParent().width, avail = w - 104;
            var w0 = a.getContentSize().width, w1 = b.getContentSize().width;
            var k = Math.min(1, avail / Math.max(1, w0 + w1));
            a.setScale(k);
            b.setScale(k);
            a.x = b.x = 52 + w0 * k + (avail - (w0 + w1) * k) / 2; // chỗ nối "9999" | "/598"
        }
    },
    // nảy số khi vàng / KC đổi, theo tỉ lệ đã co
    nrPopTopLabel: function(lbl) {
        var k = lbl._nrK || 1;
        lbl.runAction(cc.Sequence.create(cc.EaseOut.create(cc.ScaleTo.create(0.25, 1.4 * k), 2), cc.ScaleTo.create(0.2, k)));
    },

    // 玩家信息 (上面一排)
    initPlayer: function() {
        var _this = this;

        var ww = WINSIZE.width - 175 - 140; // 减去左右两边
        var gold_floor = new cc.MenuItemImage(resPlist.up_frame, resPlist.up_frame, this.buyGold, this);
        gold_floor.setPosition(175 + ww / 2, WINSIZE.height - 35);

        var stone_floor = new cc.MenuItemImage(resPlist.up_frame, resPlist.up_frame, this.buyStone, this);
        stone_floor.setPosition(175 + ww / 6 * 5, gold_floor.y);

        var sp_floor = this._sp_floor = NumUnit.initImage(175 + ww / 6, gold_floor.y, resPlist.up_frame, this, tagMain.DROP_MENU);

        var icon_gold = NumUnit.initImage(25, gold_floor.height / 2, UiRes.icon_gold, gold_floor);
        var icon_sp = NumUnit.initImage(25, sp_floor.height / 2, UiRes.icon_food, sp_floor);
        var icon_stone = NumUnit.initImage(25, stone_floor.height / 2, UiRes.icon_money, stone_floor);
        icon_gold.scale = icon_sp.scale = icon_stone.scale = 0.8;

        var btn_gold = new cc.MenuItemImage(resPlist.icon_add, resPlist.icon_add, this.buyGold, this);
        btn_gold.setPosition(gold_floor.x + gold_floor.width / 2 - 25, gold_floor.y);

        var btn_sp = new cc.MenuItemImage(resPlist.icon_add, resPlist.icon_add, this.buySp, this);
        btn_sp.setPosition(sp_floor.x + sp_floor.width / 2 - 25, sp_floor.y);

        var btn_stone = new cc.MenuItemImage(resPlist.icon_add, resPlist.icon_add, this.buyStone, this);
        btn_stone.setPosition(stone_floor.x + stone_floor.width / 2 - 25, stone_floor.y);

        var menu_top = cc.Menu.create(gold_floor, stone_floor, btn_gold, btn_sp, btn_stone);
        menu_top.setPosition(0, 0);
        this.addChild(menu_top, tagMain.DROP_MENU + 1);

        this._old_gold = gamePlayer.gold;
        this._old_stone = gamePlayer.stone;
        this.txt_gold = NumUnit.initLabelBMF(gold_floor.width / 2, gold_floor.height / 2, gold_floor, 32, NumUnit.formatNum(gamePlayer.gold), font.font_white_fnt);
        this.txt_stone = NumUnit.initLabelBMF(stone_floor.width / 2, stone_floor.height / 2, stone_floor, 32, NumUnit.formatNum(gamePlayer.stone), font.font_white_fnt);
        this.txt_sp = [];
        this.txt_sp[0] = NumUnit.initLabelBMF(sp_floor.width / 2, sp_floor.height / 2, sp_floor, 32, gamePlayer.sp, font.font_white_fnt, 1, 0.5);
        this.txt_sp[1] = NumUnit.initLabelBMF(sp_floor.width / 2, sp_floor.height / 2, sp_floor, 32, "/" + Config.level[gamePlayer.team_lv].init_sp, font.font_white_fnt, 0, 0.5);
        if (gamePlayer.sp > Config.level[gamePlayer.team_lv].init_sp)
        {
            this.txt_sp[0].color = gameColor.sky;
        }
        this.nrFitTopBar();

        // SP显示
        this.spBg = NumUnit.initScale9Sprite(WINSIZE.width / 2, WINSIZE.height - 80, 330, 180, this, 4, tagMain.DROP_MENU, 0.5, 1);
        this.spBg.visible = false;
        this.spBgNode = cc.Node.create();
        this.spBgNode.anchorX = 0.5;
        this.spBgNode.anchorY = 1.0;
        this.spBgNode.setContentSize(330, 180);
        this.spBgNode.setPosition(this.spBg.x, this.spBg.y);
        this.addChild(this.spBgNode, tagMain.DROP_MENU + 1);
        this.spBgNode.visible = false;

        this.txt_time_now = NumUnit.initLabel(20, 150, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.timenow + "00:00:00", null, null, 0, 0, 0);
        this.txt_sp_buy_times = NumUnit.initLabel(20, 120, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.spbuytimes + this._sp_buy_times + "/" + (gamePlayer.vip_lv + 1), null, null, 0, 0, 0);
        this.txt_sp_max = NumUnit.initLabel(20, 90, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.spismax, null, null, 0, 0, 0);
        this.txt_sp_time = NumUnit.initLabel(20, 90, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.sptime + "00:00:00", null, null, 0, 0, 0);
        this.txt_time_all = NumUnit.initLabel(20, 60, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.sptimeall + "00:00:00", null, null, 0, 0, 0);
        this.txt_sp_gap = NumUnit.initLabel(20, 30, this.spBgNode, Cache.languageConfig.MainScene_spSize, LANSTR.spgap, null, null, 0, 0, 0);
        this.txt_sp_time.visible = false;
        this.txt_time_all.visible = false;
        this.txt_sp_gap.visible = false;

        var onTouch = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches: true,
            onTouchBegan: function(touch, event) {
                var target = event.getCurrentTarget();

                var location = target.convertToNodeSpace(touch.getLocation());
                var rect = cc.rect(0, 0, 160, 50);
                if (cc.rectContainsPoint(rect, location))
                {
                    _this.spBg.visible = true;
                    _this.spBgNode.visible = true;
                    return true;
                }
                return false;
            },
            onTouchEnded: function(touch, event) {
                _this.spBg.visible = false;
                _this.spBgNode.visible = false;
            }
        });
        cc.eventManager.addListener(onTouch, this._sp_floor);



        // 玩家头像
        this._player_icon = gamePlayer.icon;
        var icon = gamePlayer.getIcon();
        var frame = gamePlayer.getFrame();
        var img_player = NumUnit.initImage(55, WINSIZE.height - 60, icon, this, tagMain.PLAYER_ICON - 1);
        img_player.scale = 0.8;
        var icon_team = new cc.MenuItemImage(frame, frame, this.showPlayer, this);
        NrAnim.menuItem(icon_team, frame); // NR: khung động
        icon_team.setPosition(img_player.x, img_player.y);
        icon_team.scale = 0.8;
        
        var vipImage = gamePlayer.vip_lv > 15 ? resPlist.head_vip2 : resPlist.head_vip;
        var vipLv = gamePlayer.vip_lv > 15 ? gamePlayer.vip_lv - 15 : gamePlayer.vip_lv;
        var vip_floor = this.txt_vip_floor = NumUnit.initImage(img_player.x + 45, img_player.y + 45, resPlist.head_vip_floor, this, tagMain.LANTERN_FLOOR, 0, 1);
        var vip_text = NumUnit.initImage(vip_floor.width / 2, vip_floor.height / 2+1, vipImage, vip_floor);
        this.txt_vip = NumUnit.initLabel(58, vip_floor.height / 2, vip_floor, 20, vipLv);
        if (gamePlayer.vip_lv <= 0)
            this.txt_vip_floor.visible = false;
        var lv_floor = NumUnit.initImage(img_player.x + 45, img_player.y - 27, UiRes.team_level, this, tagMain.LANTERN_FLOOR);
        this.txt_lv = NumUnit.initLabel(lv_floor.width / 2, lv_floor.height / 2, lv_floor, 20, gamePlayer.team_lv);
        var name_floor = NumUnit.initImage(img_player.x, img_player.y - 60, UiRes.team_name_frame, this, tagMain.PLAYER_ICON - 1);
        this.txt_name = NumUnit.initLabel(name_floor.width / 2, name_floor.height / 2, name_floor, 20, gamePlayer.team_name);
        if (gamePlayer.team_name == null || gamePlayer.team_name == "")
        {
            this.txt_name.setString(LANSTR.nonameteam);
        }

        EventDispatcher.shared().addListener(EventConst.updatePlayTeamName, function(cmd, data) {
            _this.txt_name.setString(gamePlayer.team_name);
            if (gamePlayer.team_name == null || gamePlayer.team_name == "")
            {
                _this.txt_name.setString(LANSTR.nonameteam);
            }
        }, Delgate.delgate_MainScene);

        // 充值
        var btn_shop = NrTopIcon.item("pay", this.buyStone, this); // NR: hàng nút trên cùng một kiểu (NrTopIcon)
        btn_shop.setPosition(230, WINSIZE.height - 115);

        // 充值特效
        // NR: bỏ hiệu ứng ánh sáng xoay (user 23/11)

        // 签到
        var btn_sign_in = NrTopIcon.item("sign_in", this.goSignIn, this);
        btn_sign_in.setPosition(btn_shop.x + NrTopIcon.GAP, btn_shop.y); // NR: hàng nút sát nhau (user 23/11)

        // 活动
        var btn_active = NrTopIcon.item("activity", this.goActivity, this);
        btn_active.setPosition(btn_sign_in.x + NrTopIcon.GAP, btn_sign_in.y);
        this.updateActivityGet();

        // 活动特效
        // NR: bỏ hiệu ứng ánh sáng xoay (user 23/11)

        // 首充礼包
        this.btn_gift = NrTopIcon.item("firstpay", this.goGift, this); // NR: Quà nạp lần đầu cùng kiểu hàng nút (chặng VIP dưới: ảnh cũ, scale 0.8)
        this.btn_gift.setPosition(btn_active.x + NrTopIcon.GAP, btn_active.y);
        // (scale: NrTopIcon.SCALE)
        this.btn_gift.setVisible(false);

        // 升级礼包
        this.btn_lvup = new cc.MenuItemImage(resPlist.icon_lvup, resPlist.icon_lvup, this.goLvUp, this);
        this.btn_lvup.setPosition(this.btn_gift.x + NrTopIcon.GAP, this.btn_gift.y + 1);
        this.btn_lvup.setScale(0.8);
        this.btn_lvup.visible = false;

        var menu_player = cc.Menu.create(icon_team, btn_shop, btn_sign_in, btn_active, this.btn_gift, this.btn_lvup);
        menu_player.setPosition(0, 0);
        this.addChild(menu_player, tagMain.PLAYER_ICON);

        // 活动红点
        this.mark_active = NrTopIcon.attachMark(btn_active); // NR: chấm đỏ cùng vị trí mọi nút (NrTopIcon.attachMark)
        this.mark_active.setVisible(false);
        // NR: chấm đỏ nút Quà nạp lần đầu / quà VIP khi chặng đang hiện đã nhận được (đã nạp / đủ VIP)
        this.mark_gift = NrTopIcon.attachMark(this.btn_gift);
        this.mark_gift.setVisible(false);
        this.updateGiftMark = function() {
            var can = false;
            if (_this.btn_gift && _this.btn_gift.isVisible()) {
                if (gamePlayer.had_recharge_gift == 0) can = (gamePlayer.recharge_times || 0) > 0;
                else if (gamePlayer.had_vip5_gift == 0) can = gamePlayer.vip_lv >= 5;
                else if (gamePlayer.had_vip9_gift == 0) can = gamePlayer.vip_lv >= 9;
                else if (gamePlayer.had_vip11_gift == 0) can = gamePlayer.vip_lv >= 11;
                else if (gamePlayer.had_vip13_gift == 0) can = gamePlayer.vip_lv >= 13;
            }
            if (_this.mark_gift) _this.mark_gift.setVisible(can);
        };
        EventDispatcher.shared().addListener(EventConst.redMarkActivity, function() {
            _this.updateActivityGet();
        }, Delgate.delgate_MainScene);

        // 聊天
        this.btn_chat = new cc.MenuItemImage(ChatRes.chat_up, ChatRes.chat_down, this.openChatView, this);
        this.btn_chat.setPosition(this.btn_chat.width / 2, WINSIZE.height / 2);
        this.menu_chat = cc.Menu.create(this.btn_chat);
        this.menu_chat.setPosition(0, 0);
        this.addChild(this.menu_chat, tagMain.LANTERN_FLOOR);

        this.mark_chat = NumUnit.initImage(this.btn_chat.width - 15, this.btn_chat.height - 15, UiRes.icon_red, null);
        this.btn_chat.addChild(this.mark_chat, 3);
        this.mark_chat.setVisible(false);

        EventDispatcher.shared().addListener(EventConst.GotReachargeGift, function() {
            _this.btn_gift.visible = false;
            if (gamePlayer.had_recharge_gift == 0)
            {
                _this.btn_gift.visible = true;
            } else if (gamePlayer.had_vip5_gift == 0)
            {
                _this.btn_gift.setNormalImage(cc.Sprite.create(resPlist.icon_libao_v5));
                _this.btn_gift.setSelectedImage(cc.Sprite.create(resPlist.icon_libao_v5));
                _this.btn_gift.setScale(0.8);
            } else if (gamePlayer.had_vip9_gift == 0)
            {
                _this.btn_gift.setNormalImage(cc.Sprite.create(resPlist.icon_libao_v9));
                _this.btn_gift.setSelectedImage(cc.Sprite.create(resPlist.icon_libao_v9));
                _this.btn_gift.setScale(0.8);
            } else if (gamePlayer.had_vip11_gift == 0)
            {
                _this.btn_gift.setNormalImage(cc.Sprite.create(resPlist.icon_libao_v11));
                _this.btn_gift.setSelectedImage(cc.Sprite.create(resPlist.icon_libao_v11));
                _this.btn_gift.setScale(0.8);
            } else if (gamePlayer.had_vip13_gift == 0)
            {
                _this.btn_gift.setNormalImage(cc.Sprite.create(resPlist.icon_libao_v13));
                _this.btn_gift.setSelectedImage(cc.Sprite.create(resPlist.icon_libao_v13));
                _this.btn_gift.setScale(0.8);
            } else
            {
                _this.btn_gift.visible = false;
            }
            if (_this.updateGiftMark) _this.updateGiftMark();
            if (_this.mark_gift) NrTopIcon.placeMark(_this.mark_gift); // chặng VIP: nút scale 0.8

            if (_this.btn_gift.isVisible())
            {
                if (_this.zhuangPanMenu) {
                    _this.zhuangPanMenu.setPosition(_this.btn_gift.x + NrTopIcon.GAP, _this.btn_gift.y);
                }
            }
            else
            {
                if (_this.zhuangPanMenu) {
                    _this.zhuangPanMenu.setPosition(_this.btn_gift.x, _this.btn_gift.y);
                }
            }
        }, Delgate.delgate_MainScene);

        // 等级礼包更新
        EventDispatcher.shared().addListener(EventConst.TeamLvUp, function() {
            _this.updateLvReward();
        }, Delgate.delgate_MainScene);

        // 签到红点标记
        EventDispatcher.shared().addListener(SVRCMD.SignInInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(Delgate.delgate_MainScene, SVRCMD.SignInInfo);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }
            var date = new Date(Cache.getServerTime());
            var hasDays = data.data["days"];

            var isSignIn = false;
            for (var i in hasDays)
            {
                if (hasDays[i].day == date.getDate())
                {
                    isSignIn = true;
                    break;
                }
            }

            if (!isSignIn)
            {
                _this.mark_sign_in = NrTopIcon.attachMark(btn_sign_in); // NR: chấm đỏ cùng vị trí mọi nút
                _this.mark_sign_in.setVisible(true);

                EventDispatcher.shared().addListener(SVRCMD.SignIn, function(cmd, data) {
                    var errorcode = pkgReader.getPkgError(data);
                    if (errorcode)
                    {
                        return;
                    }

                    EventDispatcher.shared().removeListenerByDelgate(Delgate.delgate_MainScene, SVRCMD.SignIn);
                    _this.mark_sign_in.removeFromParent();
                    _this.mark_sign_in = null;
                }, Delgate.delgate_MainScene);
            }

            Netty.shared().sendPackage(SVRCMD.GetLvRewardInfo, []);
        }, Delgate.delgate_MainScene);

        // 获取等级礼包领取情况
        EventDispatcher.shared().addListener(SVRCMD.GetLvRewardInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.GetLvRewardInfo);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            if (data.data)
                _this._gots = data.data;
            else
                _this._gots = [];
            _this.eventLvReward();

            Netty.shared().sendPackage(SVRCMD.MessageInfo, []);
        }, this);

        // 邮箱红点标记
        EventDispatcher.shared().addListener(SVRCMD.MessageInfo, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            // 更新购买体力次数
            Netty.shared().sendPackage(SVRCMD.DailyGet, ["PLAYER_GOODS2_COUNT_ID_1001"]);

            var messages = data.data["messages"];
            for (var id in messages)
            {
                var mail = new Mail(messages[id]);
                if (mail.has_read == Mail.READ_NONE)
                {
                    _this.mark_mail.setVisible(true);
                    //                    _this.mail_area.loadTextures("mainbg_mail_busy.png", "mainbg_mail_busy.png", "", ccui.Widget.PLIST_TEXTURE);
                    return;
                }
            }
            _this.mark_mail.setVisible(false);
            //            _this.mail_area.loadTextures("mainbg_mail.png", "mainbg_mail.png", "", ccui.Widget.PLIST_TEXTURE);
        }, Delgate.delgate_MainScene);

        // 聊天红点标记
        EventDispatcher.shared().addListener(SVRCMD.Chat, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }
            if (data.data && data.data.chat)
            {
                var chat = data.data.chat;
                if (chat.player_id != gamePlayer.id)
                {
                    if (chat.send_to == 0 || chat.send_to == -1 || chat.send_to == gamePlayer.id)
                    {
                        if (!_this.isOpenChat)
                        {
                            _this.mark_chat.setVisible(true);
                        }
                    }
                }
            }
        }, Delgate.delgate_MainScene);

        EventDispatcher.shared().addListener(EventConst.updatePrivateMark, function(cmd, data) {
            _this.mark_chat.setVisible(data[0]);
        }, Delgate.delgate_MainScene);

        // 初始请求是否有新私聊消息(有加红点)
        EventDispatcher.shared().addListener(SVRCMD.ChatMessage, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.ChatMessage);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }
            var rawChats = (data.data && data.data.chats) ? data.data.chats : [];
            var unreadChats = [];
            for (var i = 0; i < rawChats.length; i++) {
                var c = rawChats[i];
                if (c && c.send_to == gamePlayer.id && c.player_id != gamePlayer.id) {
                    unreadChats.push(c);
                }
            }
            if (unreadChats.length > 0)
            {
                if (gameArmy.private_chat_create_time < unreadChats[0].create_time)
                    this.mark_chat.setVisible(true);
            }
        }, this);
        Netty.shared().sendPackage(SVRCMD.ChatMessage, [ChatConst.TYPE_PRIVATE]);

        // 更新购买体力次数
        EventDispatcher.shared().addListener(SVRCMD.DailyGet, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }
            if (data.data.key != "PLAYER_GOODS2_COUNT_ID_1001") return;

            _this._sp_buy_times = data.data["value"];

        }, Delgate.delgate_MainScene);

        Netty.shared().sendPackage(SVRCMD.SignInInfo, []);


        // 侦听人物信息
        EventDispatcher.shared().addListener(SVRCMD.PlayerAttr, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }
            if (_this.updateGiftMark) _this.updateGiftMark(); // NR: vừa nạp -> chấm đỏ quà nạp lần đầu

            if (_this._old_gold != gamePlayer.gold)
            {
                _this.txt_gold.setString(NumUnit.formatNum(gamePlayer.gold));
                _this.nrFitTopBar();
                _this.nrPopTopLabel(_this.txt_gold);
            }
            if (_this._old_stone != gamePlayer.stone)
            {
                _this.txt_stone.setString(NumUnit.formatNum(gamePlayer.stone));
                _this.nrFitTopBar();
                _this.nrPopTopLabel(_this.txt_stone);
            }
            _this._old_gold = gamePlayer.gold;
            _this._old_stone = gamePlayer.stone;

            _this.txt_lv.setString(gamePlayer.team_lv);
            _this.txt_name.setString(gamePlayer.team_name);
            // VIP 16-20 hiện thành SVIP 1-5 (khung chữ SVIP), giống lúc dựng màn
            _this.txt_vip.setString(gamePlayer.vip_lv > 15 ? gamePlayer.vip_lv - 15 : gamePlayer.vip_lv);
            if (_this.txt_vip_floor && _this.txt_vip_floor.getChildren()[0])
                _this.txt_vip_floor.getChildren()[0].setSpriteFrame((gamePlayer.vip_lv > 15 ? resPlist.head_vip2 : resPlist.head_vip).replace('#', ''));
            if (gamePlayer.vip_lv > 0)
                _this.txt_vip_floor.visible = true;
            if (gamePlayer.team_name == null || gamePlayer.team_name == "")
            {
                _this.txt_name.setString(LANSTR.nonameteam);
            }
            _this.txt_sp[0].setString(gamePlayer.sp);
            _this.txt_sp[1].setString("/" + Config.level[gamePlayer.team_lv].init_sp);
            _this.nrFitTopBar();
            if (gamePlayer.sp > Config.level[gamePlayer.team_lv].init_sp)
            {
                _this.txt_sp[0].color = gameColor.sky;
            } else
            {
                _this.txt_sp[0].color = cc.color.WHITE;
            }

            // 判断显示更新计时
            if (gamePlayer.sp < Config.level[gamePlayer.team_lv].init_sp)
            {
                _this.spBg.height = 180;
                _this.txt_sp_max.visible = false;
                _this.txt_sp_time.visible = true;
                _this.txt_time_all.visible = true;
                _this.txt_sp_gap.visible = true;
                _this._sp_waiting = false;
            } else
            {
                _this.spBg.height = 130;
                _this.txt_sp_max.visible = true;
                _this.txt_sp_time.visible = false;
                _this.txt_time_all.visible = false;
                _this.txt_sp_gap.visible = false;
                _this._sp_waiting = true;
            }

            if (_this._player_icon == gamePlayer.icon)
                return;
            _this._player_icon = gamePlayer.icon;
            var icon = gamePlayer.getIcon(null, true);
            var frame = gamePlayer.getFrame();
            img_player.setSpriteFrame(icon);
            var f1 = cc.Sprite.create(frame); // NR: cc.Sprite.create để khung động chạy hình
            var f2 = cc.Sprite.create(frame);
            icon_team.setNormalImage(f1);
            icon_team.setSelectedImage(f2);
            icon_team.stopAllActions();
            icon_team.scale = 0.8;
            
        }, Delgate.delgate_MainScene);

        // sp时时更新（显示当前时间）
        this.schedule(this.timeSpRunning, 1.0);
        this.checkPlayerHead();
    },

    //没有的头像 换成鸣人
    checkPlayerHead: function()
    {
        var icon = Math.round(this._player_icon % 100000)
        if(!Config.player_head[icon] )
        {
             Netty.shared().sendPackage(SVRCMD.ChangeIcon, [10020]);
             return
        }

         var headInfo = Config.player_head[icon];
         var isHave = false

        if(headInfo.type1 == 1) //英雄拥有
        {
            if(gamePlayer.findHeroById(headInfo.hero_id) != null)
            {
                isHave = true
            }
        }

        if(!isHave && headInfo.type2 == 1) // 觉醒英雄拥有
        {
            var hero = gamePlayer.findHeroById(headInfo.hero_id)
            if(hero != null && hero.quality.quality >= Hero.QUALITY_JUEXING)
            {
                isHave = true
            }
        }

        if(!isHave && headInfo.type3 == 1) // 道具条件
        {
            if(gamePlayer.findItemNum(headInfo.itme_id || headInfo.item_id) > 0 && NR_skinHeadOk(headInfo.icon_id)) // NR: bảng ghi cột "itme_id"; avatar thức tỉnh của skin cần Lục Đạo +1
            {
                isHave = true
            }
        }

        if(!isHave)
        {
            Netty.shared().sendPackage(SVRCMD.ChangeIcon, [10020]);
        }
    },


    // 当前打开的界面
    initView: function() {
        if (MAINSCENE.currentViewStatus == null)
        {
            return;
        }

        switch (MAINSCENE.currentViewStatus)
        {
            case MAINSCENE.FIGHT_AREA_VIEW:    // 主线任务
                this.goFightArea();
                break;
            case MAINSCENE.TRAIN_VIEW:         // 狩猎森林
                this.goTrain();
                break;
            case MAINSCENE.TRIALS_VIEW:        // 忍者试炼
                this.goTrials();
                break;
            case MAINSCENE.WORLD_VIEW:         // 忍者争霸
                this.goWorld();
                break;
            case MAINSCENE.ARENA_LIMITED_VIEW:
                this.addChild(new ArenaLimitedView(this), tagMain.NINJA_MAIN_LAYER, this.popupTag);
                break;
            case MAINSCENE.PK_VIEW:            // 竞技场
                this.goPkArea();
                break;
            case MAINSCENE.NINJA_VIEW:         // 伙伴
                this.clickNinja();
                break;
            case MAINSCENE.FRIEND_VIEW:        // 友情
                //this.clickFriendship();
                this.goFightArea();
                break;
            case MAINSCENE.MINERAL_VIEW:       // 忍者据点
                this.goMineral();
                break;
            case MAINSCENE.UINION_VIEW:        // 公会
                this.goUnion();
                break;
            case MAINSCENE.CROSS_WAR_VIEW:        // 公会
            case MAINSCENE.WAR_VIEW:           // 公会战
                this.goUnion();
                break;
            case MAINSCENE.SHADOW_VIEW:        // 影之竞技场
                this.goShadowPkArea();
                break;
            case MAINSCENE.MISSION_VIEW:       // 忍者任务
                this.goMission();
                break;
            case MAINSCENE.BEAST_VIEW:         // 尾兽讨伐
                this.goBeast();
                break;
            case MAINSCENE.SCHOOL_VIEW:        // 忍者学院
                this.goSchool();
                break;
            case MAINSCENE.LOSTTOWER_VIEW:     // 失落之塔
                this.goCommonTower()
                break;
            case MAINSCENE.NOENDTOWER_VIEW:     // 无尽之塔
                this.goWujinTower();
                break;
            case MAINSCENE.NOENDTOWER_EX:     // 无尽之塔扩展
                this.goWujinTowerEX();
                break;

            case MAINSCENE.CROSS_SHADOW:     // 争霸赛
                this.goCossShadow();
                break;

            default:
                break;
        }
    },

    // sp计时判断
    initSp: function() {
        var _this = this;
        EventDispatcher.shared().addListener(SVRCMD.SpInfo, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            _this.spTime = data.data["spTime"] || 0;
            gamePlayer.sp = data.data["sp"] || gamePlayer.sp;

            // 判断显示更新计时
            if (gamePlayer.sp < Config.level[gamePlayer.team_lv].init_sp)
            {
                _this.spBg.height = 180;
                _this.txt_sp_max.visible = false;
                _this.txt_sp_time.visible = true;
                _this.txt_time_all.visible = true;
                _this.txt_sp_gap.visible = true;
                _this._sp_waiting = false;
            } else
            {
                _this.spBg.height = 130;
                _this.txt_sp_max.visible = true;
                _this.txt_sp_time.visible = false;
                _this.txt_time_all.visible = false;
                _this.txt_sp_gap.visible = false;
                _this._sp_waiting = true;
            }

            _this.txt_sp[0].setString(gamePlayer.sp);
            _this.txt_sp[1].setString("/" + Config.level[gamePlayer.team_lv].init_sp);
            _this.nrFitTopBar();
            if (gamePlayer.sp > Config.level[gamePlayer.team_lv].init_sp)
            {
                _this.txt_sp[0].color = gameColor.sky;
            } else
            {
                _this.txt_sp[0].color = cc.color.WHITE;
            }
        }, Delgate.delgate_MainScene);

        Netty.shared().sendPackage(SVRCMD.SpInfo, []);
    },

    // 每秒运行
    timeSpRunning: function() {
        if (!this._sp_waiting)
        {
            var allSecond = Math.round((Cache.getServerTime() - this.spTime * 1000) / 1000);
            var spTiming = allSecond % parseInt(ConfigGlobalVar.INTERVAL_SP);

            this.txt_sp_time.setString(LANSTR.sptime + NumUnit.getHourString(parseInt(ConfigGlobalVar.INTERVAL_SP) - spTiming));
            var sp_dif = Config.level[gamePlayer.team_lv].init_sp - gamePlayer.sp;
            this.txt_time_all.setString(LANSTR.sptimeall + NumUnit.getHourString(parseInt(ConfigGlobalVar.INTERVAL_SP) * sp_dif - spTiming));

            if (allSecond >= parseInt(ConfigGlobalVar.INTERVAL_SP))
            {
                this._sp_waiting = true;
                Netty.shared().sendPackage(SVRCMD.SpInfo, []);
            }
        }

        this.txt_time_now.setString(LANSTR.timenow + NumUnit.getHourAll(NumUnit.getServerTimeByZone()));
        this.txt_sp_buy_times.setString(LANSTR.spbuytimes + this._sp_buy_times + "/" + (gamePlayer.vip_lv + 1));
    },

    // 跑马灯初始
    initLantern: function() {
        // NR: cao 52 (trước 40): chữ có dấu chồng (ề, ố, ữ...) bị khung cắt mất dấu phía trên
        this._lantern_floor = new cc.LayerColor(cc.color(255, 255, 255, 150), WINSIZE.width - 400, 52);
        this._lantern_floor.setPosition(200, 524);
        this._lantern_floor.visible = false;
        this.addChild(this._lantern_floor, tagMain.LANTERN_FLOOR);

        var mask = this._lantern_mask = cc.ClippingNode.create();
        mask.width = this._lantern_floor.width;
        mask.height = this._lantern_floor.height;

        var stencil = cc.DrawNode.create();
        var rectangle = [cc.p(0, 0), cc.p(mask.width, 0),
        cc.p(mask.width, mask.height),
        cc.p(0, mask.height)];

        stencil.drawPoly(rectangle, cc.color.WHITE, 1, cc.color.WHITE);
        mask.stencil = stencil;
        this._lantern_floor.addChild(mask);

        var _this = this;
        this._lanterns = [];
        this._lanternSys = [];
        this._isLanterning = false;

        //LANTERN.sysTimes = [];

        // 初始消息
        // NR: danh sách thông báo hệ thống (web Admin > Thông báo) lúc vào game, và khi Admin xoá thông báo
        EventDispatcher.shared().addListener(SVRCMD.LanternInfo, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
                return;
            this.nrSetSysLanterns(data.data && data.data["lanterns"]);
            this.onLantern();
        }, this);
        Netty.shared().sendPackage(SVRCMD.LanternInfo, []);

        // 时时动态
        EventDispatcher.shared().addListener(SVRCMD.Lantern, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var lantern = data.data["lantern"];
            // 系统消息，加入 this._lanternSys
            if (lantern["type"] == LANTERN.TYPE_SYSTEM)
            {
                this.nrAddSysLantern(lantern);   // NR: thông báo mới gửi từ web Admin
            } else
            {
                // 大转盘 排除自己
                if (lantern.type != LANTERN.TYPE_TAKE_REWARD || lantern.params[2] != gamePlayer.id)
                {
                    this._lanterns.push(lantern);
                    this.onLantern();
                }
            }
        }, this);
    },

    // 跑马灯播放中
    // NR: thông báo hệ thống (LANTERN.TYPE_SYSTEM, web Admin > Thông báo). Mỗi thông báo chạy lúc bắt đầu (from) rồi
    // lặp lại mỗi interval phút tới khi hết hạn (to); interval 0 = chỉ chạy 1 lần. Bản gốc đặt giờ chờ theo mili-giây
    // (scheduleOnce nhận giây) và lưu thông báo đẩy xuống sai chỗ nên lặp lại thì lỗi.
    nrSetSysLanterns: function(list) {
        var nodes = this._nrSysNodes || [];
        for (var i = 0; i < nodes.length; i++)
            nodes[i].removeFromParent(true);
        this._nrSysNodes = [];
        this._lanternSys = {};
        this._lanterns = (this._lanterns || []).filter(function(l) { return l.type != LANTERN.TYPE_SYSTEM; });
        for (var k = 0; list && k < list.length; k++)
            this.nrAddSysLantern(list[k]);
    },

    nrAddSysLantern: function(l) {
        var _this = this;
        if (!l || !l.id)
            return;
        if (l.nr_snowking && l.nr_hokage && LANSTR.nr_snowking_back) { // NR: người đeo khung Tuyết Hoa 2 vào game: "Tuyết Vương <tên> đã về làng!" chữ xanh tuyết
            var nrEn = cc.formatStr("Snow King %s has returned to the village!", l.nr_hokage); // như Hokage: câu theo ngôn ngữ + tiếng Anh theo sau
            var nrLoc = cc.formatStr(LANSTR.nr_snowking_back, l.nr_hokage);
            l.msg = "<05" + (nrLoc == nrEn ? nrEn : nrLoc + " " + nrEn) + ">";
        }
        else if (l.nr_hokage) // NR: "Hokage <tên> đã về làng!" (người có khung Top Server vào game), chữ cam
            l.msg = "<04Hokage " + l.nr_hokage + " đã về làng! Hokage " + l.nr_hokage + " has returned to the village!>"; // Việt + Anh như thông báo bảo trì
        l.type = LANTERN.TYPE_SYSTEM;
        var now = Cache.getServerTime() / 1000;
        if (now > l.to)
            return;
        if (!this._nrSysNodes)
            this._nrSysNodes = [];
        if (!this._lanternSys || this._lanternSys instanceof Array)
            this._lanternSys = {};
        this._lanternSys[l.id] = l;
        // lần chạy gần nhất (giữ qua lúc nhận lại danh sách khi Admin sửa / xoá thông báo khác): không chạy lại ngay mà
        // đợi đủ chu kỳ; sửa nội dung / chu kỳ thì coi là thông báo mới, chạy ngay
        var key = l.id + "|" + l.interval + "|" + l.msg;
        LANTERN.nrLast = LANTERN.nrLast || {};
        var startAt = 0;
        if (now < l.from)
            startAt = l.from - now;
        else if (LANTERN.nrLast[key] != null)
        {
            if (!(l.interval > 0))
                return;   // chạy 1 lần: đã chạy rồi
            startAt = Math.max(0, LANTERN.nrLast[key] + 60 * l.interval - now);
        }
        var play = function() {
            var t = Cache.getServerTime() / 1000;
            if (_this._lanternSys[l.id] !== l || t > l.to || t < l.from)
                return;
            LANTERN.nrLast[key] = t;
            _this._lanterns.unshift(l);
            _this.onLantern();
        };
        var node = new cc.Node();
        this.addChild(node);
        this._nrSysNodes.push(node);
        var start = function() {
            play();
            if (l.interval > 0)
                node.schedule(function() {
                    if (Cache.getServerTime() / 1000 > l.to)
                        node.unscheduleAllCallbacks();
                    else
                        play();
                }, 60 * l.interval);
        };
        if (startAt > 0)
            node.scheduleOnce(start, startAt);
        else
            start();
    },

    onLantern: function() {
        if (this._isLanterning || this._lanterns.length <= 0)
            return;

        var lantern = this._lanterns.shift();

        this._isLanterning = true;
        this._lantern_floor.visible = true;

        var node = cc.Node.create();
        var ww = 0;     // 总长度
        var fs = 26;    // 字体大小
        var speed = 100;// 速度

        var mask = this._lantern_mask;

        var txt_1 = null;
        var txt_2 = null;
        var txt_3 = null;
        var txt_4 = null;
        var txt_5 = null;
        var txt_6 = null;

        switch (lantern.type)
        {
            case LANTERN.TYPE_SYSTEM:
                var msgs = this.getSysMsg(lantern.msg);
                if (msgs.length > 0)
                {
                    var txts = [];
                    ww = WINSIZE.width - 400;
                    for (var i in msgs)
                    {
                        if (i == 0)
                        {
                            txts[i] = NumUnit.initLabel(0, 0, node, fs, msgs[i].text, msgs[i].color, null, 0, 0, 0);
                        } else
                        {
                            txts[i] = NumUnit.initLabel(txts[i - 1].x + txts[i - 1].getContentSize().width, 0, node, fs, msgs[i].text, msgs[i].color, null, 0, 0, 0);
                        }
                        ww += txts[i].getContentSize().width;
                    }
                } else
                {
                    txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.msg, cc.color.BLACK, null, 0, 0, 0);
                    ww = txt_1.getContentSize().width + WINSIZE.width - 400;
                }
                break;
            case LANTERN.TYPE_NINJA_FIGHT:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, LANSTR.congratulation, cc.color.BLACK, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, " " + LANSTR.overcrusade, cc.color.BLACK, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_BOX:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                var box_name = (Config.box[lantern.params[1]] && Config.box[lantern.params[1]].name) || ""
                var eqiup_name = (Config.equip[lantern.params[2]] || Config.equip[lantern.params[2]].name) || ""
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, cc.formatStr(LANSTR.buyboxgetequip, box_name), cc.color.YELLOW, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, eqiup_name, gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_SHOP_ITEM:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, LANSTR.congratulation, cc.color.BLACK, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, " " + LANSTR.zai + lantern.params[1] + LANSTR.zhongbuy + " ", cc.color.BLACK, null, 0, 0, 0);
                txt_4 = NumUnit.initLabel(txt_3.x + txt_3.getContentSize().width, 0, node, fs, lantern.params[2], gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + txt_4.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_BEAST:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, LANSTR.congratulation, cc.color.BLACK, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, " " + LANSTR.de + " ", cc.color.BLACK, null, 0, 0, 0);
                txt_4 = NumUnit.initLabel(txt_3.x + txt_2.getContentSize().width, 0, node, fs, lantern.params[1], gameColor.purple, null, 0, 0, 0);
                txt_5 = NumUnit.initLabel(txt_4.x + txt_4.getContentSize().width, 0, node, fs, " " + LANSTR.jihuo + " ", cc.color.BLACK, null, 0, 0, 0);
                txt_6 = NumUnit.initLabel(txt_5.x + txt_5.getContentSize().width, 0, node, fs, lantern.params[2], gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + txt_4.getContentSize().width + txt_5.getContentSize().width + txt_6.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_ARENA_RANK:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, LANSTR.congratulation, cc.color.BLACK, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, " " + LANSTR.pkrankupto + " ", cc.color.BLACK, null, 0, 0, 0);
                txt_4 = NumUnit.initLabel(txt_3.x + txt_3.getContentSize().width, 0, node, fs, " " + LANSTR.di + lantern.params[1] + LANSTR.ming, gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + txt_4.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_ARENA_LOST:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, " " + LANSTR.atpkpkyou, cc.color.BLACK, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_PLAYER_SAY:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, "[" + (lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0]) + "]", gameColor.say_blue, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, " " + LANSTR.sayall, gameColor.say_red, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, lantern.msg, gameColor.say_blue, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_BUY_HERO:
                var heroName = (Config.hero[lantern.params[1]] && Config.hero[lantern.params[1]].name) || ""
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, LANSTR.buyboxgethero, cc.color.BLACK, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, heroName, gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_CALL_HERO:
                var heroName = (Config.hero[lantern.params[1]] && Config.hero[lantern.params[1]].name) || ""
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, LANSTR.getheroformine, cc.color.BLACK, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, heroName, gameColor.purple, null, 0, 0, 0);
                txt_4 = NumUnit.initLabel(txt_3.x + txt_3.getContentSize().width, 0, node, fs, LANSTR.iscongratulation, cc.color.BLACK, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + txt_4.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_ARENA_WIN:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, LANSTR.inpkalotof, cc.color.BLACK, null, 0, 0, 0);
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, lantern.params[1], gameColor.purple, null, 0, 0, 0);
                txt_4 = NumUnit.initLabel(txt_3.x + txt_3.getContentSize().width, 0, node, fs, LANSTR.winliantostop, cc.color.BLACK, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + txt_4.getContentSize().width + WINSIZE.width - 400;
                break;
            case LANTERN.TYPE_TAKE_REWARD:
                txt_1 = NumUnit.initLabel(0, 0, node, fs, lantern.params[0] == "" ? LANSTR.nonameteam : lantern.params[0], cc.color.YELLOW, null, 0, 0, 0);
                var str_reward = lantern.params[3] == LANTERN.REWARD_ZUAN ? LANSTR.intakereward : LANSTR.intaketree;
                txt_2 = NumUnit.initLabel(txt_1.x + txt_1.getContentSize().width, 0, node, fs, str_reward, cc.color.BLACK, null, 0, 0, 0);
                var str = this.getRewardIntro(lantern.params[1], lantern.params[4])
                txt_3 = NumUnit.initLabel(txt_2.x + txt_2.getContentSize().width, 0, node, fs, str, gameColor.purple, null, 0, 0, 0);
                ww = txt_1.getContentSize().width + txt_2.getContentSize().width + txt_3.getContentSize().width + WINSIZE.width - 400;
                break;
        }

        node.setPosition(mask.width, mask.height / 2);
        mask.addChild(node);

        var time = ww / speed;
        var move = cc.MoveBy.create(time, cc.p(-ww, 0));
        var callFun = cc.CallFunc.create(function() {
            node.removeFromParent();
            node = null;
            this._isLanterning = false;
            this._lantern_floor.visible = false;
            this.onLantern();
        }, this);
        node.runAction(cc.Sequence.create(move, callFun));
    },


    getRewardIntro: function(itemId, item_type) {
        var intro = "";
        item_type = item_type || 1
        switch (item_type)
        {
            case ActiveItem.TYPE_ITEM:
                var item = Config.item[itemId]|| ""
                intro = (item && item.name) || "";
                break
            case ActiveItem.TYPE_EQUIP:
                var item = Config.equip[itemId]|| ""
                intro = (item && item.name) || "";
                break;
            case ActiveItem.TYPE_GOLD:
                intro = LANSTR.gold;
                break;
            case ActiveItem.TYPE_STONE:
                intro = LANSTR.stone;
                break;
            case ActiveItem.TYPE_SP:
                intro = LANSTR.sp;
                break;
            case ActiveItem.TYPE_PK:
                intro = LANSTR.ninjacoin;
                break;
            case ActiveItem.TYPE_PK2:
                intro = LANSTR.shadowcoin;
                break;
            case ActiveItem.TYPE_WORLD:
                intro = LANSTR.warcoin;
                break;
            case ActiveItem.TYPE_UNION:
                intro = LANSTR.unioncoin;
                break;
            case ActiveItem.TYPE_TEAMEXP:
                intro = LANSTR.GiftView_teamexp;
                break;
        }
        return intro;
    },


    // 获取系统走马灯消息
    getSysMsg: function(str) {
        var msgs = [];

        if (!str || str.length <= 0)
            return msgs;

        var intros = str.split(";");

        for (var i in intros)
        {
            var intro = intros[i];
            var color = cc.color.BLACK;

            var isColor = false;
            if (intro.indexOf("<") == 0 && intro.lastIndexOf(">") == intro.length - 1)
            {
                var num = intro.slice(1, 3);
                isColor = true;
                switch (num)
                {
                    case "01":
                        color = cc.color.BLUE;
                        break;
                    case "02":
                        color = gameColor.purple2;
                        break;
                    case "03":
                        color = cc.color.RED;
                        break;
                    case "04":
                        color = gameColor.orange;
                        break;
                    case "05": // NR: xanh tuyết (thông báo Tuyết Vương)
                        color = cc.color(0, 150, 235);
                        break;
                    default:
                        color = cc.color.BLACK;
                        isColor = false;
                        break;
                }
            }

            msgs[i] = {};
            if (isColor)
            {
                msgs[i].text = intro.slice(3, intro.length - 1);
            } else
            {
                msgs[i].text = intro;
            }
            msgs[i].color = color;
        }

        return msgs;
    },

    fightVideoEndView: function() {
        var layer = new PkVideoEndView();
        this.addChild(layer, 900);
    },

    // 聊天
    openChatView: function() {
        if (!this.isOpenChat)
        {
            var binUnion = false;
            EventDispatcher.shared().addListener(SVRCMD.PlayerGroupInfo, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.PlayerGroupInfo);
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    Loading.remove();
                    return;
                }

                if (data.data.playerGroup)
                {   // 判断是否在公会
                    binUnion = true;
                }
                Netty.shared().sendPackage(SVRCMD.BlackList, []);
            }, this);

            Loading.add();
            Netty.shared().sendPackage(SVRCMD.PlayerGroupInfo, []);

            EventDispatcher.shared().addListener(SVRCMD.BlackList, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.BlackList);
                Loading.remove();
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    return;
                }

                this.btn_chat.setNormalImage(cc.Sprite.create(ChatRes.chat_back_up));
                this.btn_chat.setSelectedImage(cc.Sprite.create(ChatRes.chat_back_down));
                this.btn_chat.initWithCallback(null);   // 防止重复触发

                this.chatView = new ChatView(this, data.data.blacks, binUnion);
                this.chatView.setPosition(-this.chatView.width / 2 + 6, this.btn_chat.height / 2);
                this.btn_chat.addChild(this.chatView, 2);

                this.menu_chat.setLocalZOrder(tagMain.DROP_MENU + 1);

                var action1 = cc.MoveTo.create(0.3, cc.p(this.chatView.width + this.btn_chat.width / 2 - 6, this.btn_chat.y));
                var _this = this;
                if (_this.mark_chat) {
                    _this.mark_chat.setVisible(false);
                }
                this.btn_chat.runAction(cc.Sequence.create(action1, cc.CallFunc.create(function() {
                    _this.chatView.getChatViewData();
                }, this)));

                this.isOpenChat = true;
            }, this);
        }
        else
        {
            this.btn_chat.setNormalImage(cc.Sprite.create(ChatRes.chat_up));
            this.btn_chat.setSelectedImage(cc.Sprite.create(ChatRes.chat_down));

            var action2 = cc.MoveTo.create(0.3, cc.p(this.btn_chat.width / 2, this.btn_chat.y));
            var _this = this;
            this.btn_chat.runAction(cc.Sequence.create(action2, cc.CallFunc.create(function() {
                if (_this.chatView)
                {
                    _this.chatView.removeFromParent(true);
                    _this.chatView = null;
                }
                _this.menu_chat.setLocalZOrder(tagMain.PLAYER_ICON);
                _this.btn_chat.initWithCallback(_this.openChatView.bind(_this));
            }, this)));

            this.isOpenChat = false;
        }
    },

    // 红点标记 活动
    updateActivityGet: function() {

        var activitys = [];
        var activityShows = [];

        EventDispatcher.shared().addListener(SVRCMD.GetAllEvents, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.GetAllEvents);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var events = data.data["events"];
            for (var i in events)
            {
                if (events[i].length <= 0)
                    continue;

                var arr = [];
                for (var j in events[i])
                {
                    var act = new Activity(events[i][j]);
                    if (!arr[act.kind])
                    {
                        arr[act.kind] = [];
                    }
                    arr[act.kind].push(act);
                }
                for (var k in arr)
                {
                    activitys.push(arr[k]);
                }
            }

            EventDispatcher.shared().addListener(SVRCMD.GetAllEventsProcess, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.GetAllEventsProcess);
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    Loading.remove();
                    return;
                }

                var list = data.data["process_list"];
                var process = {};
                for (var m = 0; m < list.length; m++)
                {
                    var event_id = list[m]["event_id"];
                    if (!process[event_id])
                        process[event_id] = [];
                    process[event_id].push(list[m]);
                }

                for (var i in activitys)
                {
                    var isNow = false;      // 当前活动
                    for (var j = 0; j < activitys[i].length; j++)
                    {
                        var id = activitys[i][j].id;
                        var pross = process[id];
                        if (!pross)
                            continue;

                        for (var k = 0; k < pross.length; k++)
                        {
                            if (pross[k]["player_id"] == gamePlayer.id)
                            {
                                activitys[i][j].has_received = pross[k]["has_received"];
                            }

                            if (activitys[i][j].is_global == 1)
                            {
                                if (pross[k].player_id == 0)
                                {
                                    activitys[i][j].process = pross[k]["process"];
                                }
                            } else
                            {
                                activitys[i][j].process = pross[k]["process"];
                            }
                        }

                        if (activitys[i][j].types == ActiveView.TYPE_ITEM_EXCHANGE)
                        {
                            if (activitys[i][j].process < activitys[i][j].exchange_times)
                            {
                                isNow = true;
                            }
                        } else if (activitys[i][j].has_received == 0)
                        {
                            isNow = true;
                        }

                        if (!isNow)
                            continue;
                        activityShows.push(activitys[i][j]);
                        break;
                    }
                    // 服务器未发
                    if (!isNow && activitys[i][0].process == 0)
                    {
                        activityShows.push(activitys[i][0]);
                    }
                }

                // Đổi quà: nhóm có mốc bất kỳ đổi được (đủ VIP, còn lượt, đủ nguyên liệu) là hiện chấm đỏ
                for (var i in activitys)
                {
                    if (activitys[i][0] && activitys[i][0].types == ActiveView.TYPE_ITEM_EXCHANGE && Activity.groupCanExchange(activitys[i]))
                    {
                        this.mark_active.visible = true;
                        return;
                    }
                }

                // 可领红点 判断
                for (var i in activityShows)
                {
                    if (activityShows[i].types == ActiveView.TYPE_ITEM_EXCHANGE)
                    {
                        if (gamePlayer.vip_lv >= activityShows[i].exchange_vip)
                        {
                            var cannot = false;
                            for (var k in activityShows[i].items_count)
                            {
                                var pro = Activity.getProcess(activityShows[i].items_count[k]);
                                if (!pro)
                                {
                                    cannot = true;
                                    break;
                                }
                            }
                            if (!cannot)
                            {
                                this.mark_active.visible = true;
                                return;
                            }
                        }
                    } else if (activityShows[i].types == ActiveView.TYPE_ZUAN_PAN)
                    {   // 转盘
                        this.mark_active.visible = true;
                        return;
                    } else
                    {
                        var arr = activityShows[i].conditions.split(",");
                        var condition = arr[0];
                        if (activityShows[i].process >= condition)
                        {
                            if (activityShows[i].types == ActiveView.TYPE_LOGIN_DAYS && gamePlayer.team_lv < arr[1])
                            {
                                continue;
                            } else if (activityShows[i].types == ActiveView.TYPE_VIP_REWARD && gamePlayer.vip_lv < arr[1])
                            {
                                continue;
                            }

                            this.mark_active.visible = true;
                            return;
                        }
                    }
                }
                this.mark_active.visible = false;
            }, this);

            Netty.shared().sendPackage(SVRCMD.GetAllEventsProcess, []);
        }, this);

        Netty.shared().sendPackage(SVRCMD.GetAllEvents, []);
    },

    // 签到
    goSignIn: function() {
        var signIn = new SignInView();
        this.addChild(signIn, tagMain.ABOARD_LAYER);
    },

    // 首充礼包
    goGift: function() {
        var gift = new GiftView();
        this.addChild(gift, tagMain.ABOARD_LAYER);
    },

    // 升级礼包数据刷新
    eventLvReward: function() {
        this.updateLvReward();

        var _this = this;
        EventDispatcher.shared().addListener(SVRCMD.GetLvRewardInfo, function(cmd, data) {
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            if (data.data)
                _this._gots = data.data;
            else
                _this._gots = [];
            _this.updateLvReward();

        }, Delgate.delgate_MainScene);
    },

    // 更新等级奖励信息
    updateLvReward: function() {
        var len = Config.lvReward.length;
        this._lvReward = null;
        this._canGet = false;
        this.btn_lvup.visible = false;

        for (var i = 0; i < len; i++)
        {
            var config = this._lvReward = Config.lvReward[i];
            if (gamePlayer.team_lv < config.lv)
            {        // 当前等级 < 需求等级
                this.btn_lvup.visible = false;          //始终屏蔽等级礼包
                break;
            } else if (!this._gots[config.id])
            {         // 可以领取
                this._canGet = true;
                this.btn_lvup.visible = false;
                if (GameGuideStep > 11 || GameGuideStep == 10 || GameGuideStep == 8)
                    this.goLvUp();
                break;
            }
        }
    },

    // 升级礼包
    goLvUp: function() {
        if (!this._lvReward)
            return;
        if (!gamePlayer.lvCanOpen)
            return;

        gamePlayer.lvCanOpen = false;
        var gift = new LvGiftView(this._lvReward, this._canGet);
        this.addChild(gift, tagMain.ABOARD_LAYER);
    },

    // 活动
    goActivity: function() {
        var active = new ActiveView();
        this.addChild(active, tagMain.ABOARD_LAYER);
    },

    // 买金币
    buyGold: function() {
        if (this.isOpenChat)
        {
            this.openChatView();
        }
        var shop = new ShopGold();
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 买体力
    buySp: function() {
        if (this.isOpenChat)
        {
            this.openChatView();
        }
        var shop = new ShopSp();
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 买钻石
    buyStone: function() {
        if (this.isOpenChat)
        {
            this.openChatView();
        }
        var shop = new ShopStone();
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 商店
    goShopNinja: function() {
        var shop = new ShopNinja(ShopType.SHOP_NINJA, ConfigGoods2.ID_SHOP_NINJA);
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 忍者学院
    goSchool: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.SCHOOL_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.SCHOOL_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var school = new SchoolView();
        this.addChild(school, tagMain.ABOARD_LAYER);
    },

    // 秘宝
    goTreasureBox: function() {
        var shop = new TreasureBoxView(this.main_area);
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 主线任务
    goFightArea: function() {
        var layer = new MapMainLayer(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 竞技场
    goPkArea: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.ARENA_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.ARENA_OPEN_LV + LANSTR.jiopen);
            return;
        }
        // Hồi Ức Ninja: màn chọn Đấu Trường xếp hạng / Đấu Trường giới hạn (ArenaModeView)
        var layer = new ArenaModeView(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 影之竞技场
    goShadowPkArea: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.DARK_ARENA_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.DARK_ARENA_OPEN_LV + LANSTR.jiopen);
            return;
        }
        if (gamePlayer.getHeros.length < 15)
        {
            NumUnit.prompts(LANSTR.MainScene_ownbuzu15ming);
            return;
        }
        var layer = new ShadowView(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    goCossShadow: function()
    {
        if (gamePlayer.team_lv < ConfigGlobalVar.CS_DARK_ARENA_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.CS_DARK_ARENA_OPEN_LV + LANSTR.jiopen);
            return;
        }
        // var layer = new CrossShadowMainView(this);
        // this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
        var layer = new CrossBattleChoose(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 狩猎森林
    goTrain: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.SHOULIE_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.SHOULIE_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var layer = new TrainMainLayer(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 忍者试炼
    goTrials: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.RENZHE_SHILIAN_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.RENZHE_SHILIAN_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var layer = new TrialsMainLayer(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 尾兽讨伐
    goBeast: function() {
        cc.log("尾兽讨伐++++++++++++++++");
        if (gamePlayer.team_lv < ConfigGlobalVar.BEAST_FIGHT_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.BEAST_FIGHT_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var layer = new BeastMain(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 信箱
    goEmail: function() {
        var layer = new MailView();
        this.addChild(layer, tagMain.ABOARD_LAYER);
    },

    // 尾兽
    goMonster: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.BEAST_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.BEAST_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var layer = new TailsUpgrade();
        this.addChild(layer, tagMain.ABOARD_LAYER);
    },

    // 公会
    goUnion: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.GROUP_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.GROUP_OPEN_LV + LANSTR.jiopen);
            return;
        }
        EventDispatcher.shared().addListener(SVRCMD.PlayerGroupInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.PlayerGroupInfo);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var union = new UnionView(data.data);
            this.addChild(union, tagMain.ABOARD_LAYER);
        }, this);

        Loading.add();
        Netty.shared().sendPackage(SVRCMD.PlayerGroupInfo, []);
    },

    // 神秘商人
    goMystery: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.MYSTERY_SHOP_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.MYSTERY_SHOP_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var shop = new ShopNinja(ShopType.SHOP_MYSTERY, ConfigGoods2.ID_SHOP_MYSTERY);
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 博人商店
    goBoRen: function() {
        if (gamePlayer.team_lv < 90)
        {
            NumUnit.prompts(LANSTR.teamlevelto + 90 + LANSTR.jiopen);
            return;
        }
        var shop = new ShopBoRen();
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 忍者任务
    goMission: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.TASK_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.TASK_OPEN_LV + LANSTR.jiopen);
            return;
        }

        EventDispatcher.shared().addListener(SVRCMD.TaskInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.TaskInfo);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var mission = new MissionView(data.data);
            this.addChild(mission, tagMain.ABOARD_LAYER);
        }, this);

        Loading.add();
        Netty.shared().sendPackage(SVRCMD.TaskInfo, []);
    },

    // 六道商人
    goLiudao: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.LIUDAO_SHOP_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.LIUDAO_SHOP_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var shop = new ShopNinja(ShopType.SHOP_NINJA, ConfigGoods2.ID_SHOP_NINJA);
        this.addChild(shop, tagMain.ABOARD_LAYER);
    },

    // 忍者据点
    goMineral: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.TREASURE_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.HonorItemRender_leveldaoda + ConfigGlobalVar.TREASURE_OPEN_LV + LANSTR.HonorItemRender_jikaiqi);
            return;
        }
        var layer = new MineralView();
        this.addChild(layer, tagMain.ABOARD_LAYER);
    },

    // 失落之塔
    goLostTower: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.TOWER_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.TOWER_OPEN_LV + LANSTR.jiopen);
            return;
        }

        var layer = new LostTowerChooseView(this);
        this.addChild(layer, tagMain.ABOARD_LAYER);
    },

    // 普通失落之塔
    goCommonTower : function()
    {
        var curLayerData = null;
        EventDispatcher.shared().addListener(SVRCMD.PlayerTowerInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.PlayerTowerInfo);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                Loading.remove();
                return;
            }

            curLayerData = data.data;
            if (data.data.tower.cur_layer > 1)
            {
                // 为了获取上一层宝箱是否开启过
                if (data.data.layer.has_pass == 1 && data.data.layer.layer == 35)
                    Netty.shared().sendPackage(SVRCMD.GetTowerLayer, [35]);
                else
                    Netty.shared().sendPackage(SVRCMD.GetTowerLayer, [(data.data.tower.cur_layer - 1)]);
            } else
            {
                Loading.remove();
                var layer = new LostTowerView(data.data, true, true, null);
                this.addChild(layer, tagMain.ABOARD_LAYER);
            }
        }, this);

        Loading.add(LANSTR.Loading_txt, 0.1);
        Netty.shared().sendPackage(SVRCMD.PlayerTowerInfo, []);

        EventDispatcher.shared().addListener(SVRCMD.GetTowerLayer, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.GetTowerLayer);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                return;
            }

            var isshow = false;  // 是否显示守关英雄
            var bopen = false;   // 是否已开启过宝箱
            if (data.data.layer.box_1_id == 0 || data.data.layer.box_2_id == 0
                || data.data.layer.box_3_id == 0 || data.data.layer.box_4_id == 0)
            {
                isshow = true;
                bopen = true;
            }

            if (curLayerData.layer.has_pass == 1)
            {
                isshow = false;
            }

            var layer = null;
            if (bopen)
            {
                layer = new LostTowerView(curLayerData, isshow, bopen, curLayerData.layer);
            } else
            {
                layer = new LostTowerView(curLayerData, isshow, bopen, data.data.layer);
            }
            this.addChild(layer, tagMain.ABOARD_LAYER);
        }, this);
    },

    // 无尽
    goWujinTower : function()
    {
        var difficult = Chapter.DIFFICULT_NOENDTOWER_10;

        Loading.add(LANSTR.Loading_txt, 0.1);
        EventDispatcher.shared().removeListener(SVRCMD.NoEndTowerInfo)
        Netty.shared().sendPackage(SVRCMD.NoEndTowerInfo, [difficult]);

         EventDispatcher.shared().addListener(SVRCMD.NoEndTowerInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.NoEndTowerInfo);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                Loading.remove();
                return;
            }

            var layer = new NOEndTowerView(data.data, difficult);
            this.addChild(layer, tagMain.ABOARD_LAYER);
        }, this);

    },


    // 无尽扩展
    goWujinTowerEX : function()
    {
        var difficult = NOEndTowerView.SelectDiffcult;

        Loading.add(LANSTR.Loading_txt, 0.1);
        EventDispatcher.shared().removeListener(SVRCMD.NoEndTowerInfo)
        Netty.shared().sendPackage(SVRCMD.NoEndTowerInfo, [difficult]);

         EventDispatcher.shared().addListener(SVRCMD.NoEndTowerInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.NoEndTowerInfo);
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                Loading.remove();
                return;
            }

            var layer = new NOEndTowerView(data.data, difficult);
            this.addChild(layer, tagMain.ABOARD_LAYER);
        }, this);
    },

    // 忍界争霸
    goWorld: function() {
        if (gamePlayer.team_lv < ConfigGlobalVar.NINJA_FIGHT_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.NINJA_FIGHT_OPEN_LV + LANSTR.jiopen);
            return;
        }
        var layer = new ExpeditionMainLayer(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
    },

    // 玩家信息
    showPlayer: function() {
        cc.log("showPlayer");
        var aboardView = new AboardView(this);
        this.addChild(aboardView, tagMain.ABOARD_LAYER);
    },

    // 伙伴
    clickNinja: function() {
        cc.log("clickNinja");
        if (this.tag_select == this.TYPE_NINJA)
            return;

        this.tag_select = this.TYPE_NINJA;
        MainSceneLayer.openDropMenu = this.drop_menu.isOpen;
        this.selectAndRemove();
        var layer = new NinjaMainLayer(this);
        this.addChild(layer, tagMain.NINJA_MAIN_LAYER, this.popupTag);
        this.drop_menu.closeMenu();
    },

    // 背包
    clickBag: function() {
        cc.log("clickBag");
        if (this.tag_select == this.TYPE_BAG)
            return;

        this.tag_select = this.TYPE_BAG;
        MainSceneLayer.openDropMenu = this.drop_menu.isOpen;
        this.selectAndRemove();
        var layer = new BagMainLayer();
        this.addChild(layer, tagMain.BAG_MAIN_LAYER, this.popupTag);
        this.drop_menu.closeMenu();
    },

    // 友情
    clickFriendship: function() {
        cc.log("friendship");
        if (this.tag_select == this.TYPE_PET)
            return;

        this.tag_select = this.TYPE_PET;
        MainSceneLayer.openDropMenu = this.drop_menu.isOpen;
        this.selectAndRemove();

        if (gamePlayer.team_lv < ConfigGlobalVar.FRIEND_OPEN_LV)
        {
            NumUnit.prompts(LANSTR.teamlevelto + ConfigGlobalVar.FRIEND_OPEN_LV + LANSTR.jiopen);
            return;
        }

        var layer = new FriendshipView(this);
        this.addChild(layer, tagMain.ABOARD_LAYER, this.popupTag);
        this.drop_menu.closeMenu();
    },

    // 成就
    clickHonor: function() {
        cc.log("clickHonor");
        if (this.tag_select == this.TYPE_HONOR)
            return;

        this.tag_select = this.TYPE_HONOR;
        MainSceneLayer.openDropMenu = this.drop_menu.isOpen;
        this.selectAndRemove();
        var layer = new HonorMain();
        this.addChild(layer, tagMain.HONOR_MAIN_LAYER, this.popupTag);
        this.drop_menu.closeMenu();
    },

    // 活动
    clickMission: function() {
        cc.log("clickMission");
        if (this.tag_select == this.TYPE_MISSION || !this.drop_menu.isOpen)  // 防止收起菜单也能触发按钮
            return;

        this.tag_select = this.TYPE_MISSION;
        MainSceneLayer.openDropMenu = this.drop_menu.isOpen;
        this.selectAndRemove();
        var layer = new MissionMain();
        this.addChild(layer, tagMain.MISSION_MAIN_LAYER, this.popupTag);
        this.drop_menu.closeMenu();
    },

    // 选中当前按钮 并删除已存在的弹窗
    selectAndRemove: function() {
        this.drop_menu.selectMenu(this.tag_select);

        var popup = this.getChildByTag(this.popupTag);
        if (popup)
        {
            popup.removeFromParent();
            popup = null;
        }

        if (this.isOpenChat)
        {
            this.openChatView();
        }
    },

    // 弹窗全关时，选择为空
    selectNone: function() {
        this.tag_select = this.TYPE_NONE;
        this.drop_menu.selectMenu(this.tag_select);
    },


    updateZhuanPanPos: function() {
        if (!ActivityDataManager.instance().isGetDataDone())
        {
            return
        }

        if (this._isLoadZhuanPan) { return }

        if (this.zhuangPanMenu)
        {
            this.zhuangPanMenu.removeFromParent(false)
        }

        var menu_player = cc.Menu.create();
        this.addChild(menu_player, tagMain.PLAYER_ICON);
        this.zhuangPanMenu = menu_player

        if (this.btn_gift.isVisible())
        {
            menu_player.setPosition(this.btn_gift.x + NrTopIcon.GAP, this.btn_gift.y);
        }
        else
        {
            menu_player.setPosition(this.btn_gift.x, this.btn_gift.y);
        }

        var x = 0
        if (ActivityDataManager.instance().getItemZhuan() ||
            ActivityDataManager.instance().getStoneZhuan() ||
            ActivityDataManager.instance().getGoldZhuan())
        {
            var btn = NrTopIcon.item("medal", this.goItemZhuan, this);
            btn.setPosition(x, 0);
            menu_player.addChild(btn)
            x = x + NrTopIcon.GAP

            // NR: bỏ hiệu ứng ánh sáng xoay (user 23/11)
        }

        // NR: nút Vòng quay Giáng Sinh (sự kiện Noel; hiện khi dòng 9004 bật ở Admin)
        if (ActivityDataManager.instance().getNoelZhuan())
        {
            var noelBtn = NrTopIcon.item("xmas", this.goNoelZhuan, this);
            noelBtn.setPosition(x, 0);
            menu_player.addChild(noelBtn);
            menu_player._nrNoel = noelBtn; // NR: Top Nạp chen vào bên trái XMAS (NrTopRecharge.install)
            noelBtn._nrBaseX = x;
            // NR: chấm đỏ khi còn lượt quay miễn phí hôm nay (PlayerLuckyInfo.free); đóng vòng quay thì hỏi lại (LotteryView.onExit)
            var nrNoelMark = NrTopIcon.attachMark(noelBtn), nrNoelData = ActivityDataManager.instance().getNoelZhuan();
            NrTopIcon.noelMark = function() {
                if (!nrNoelMark.getParent() || !nrNoelData || !nrNoelData.basic) return;
                var dg = {};
                EventDispatcher.shared().addListener(SVRCMD.PlayerLuckyInfo, function(cmd, data) {
                    EventDispatcher.shared().removeListenerByDelgate(dg, SVRCMD.PlayerLuckyInfo);
                    if (!pkgReader.getPkgError(data) && data.data && nrNoelMark.getParent())
                        nrNoelMark.setVisible(!!data.data.free);
                }, dg);
                Netty.shared().sendPackage(SVRCMD.PlayerLuckyInfo, [nrNoelData.basic.id]);
            };
            NrTopIcon.noelMark();
            x = x + NrTopIcon.GAP;
            var nrS = NrTopIcon.SCALE;
            noelBtn.runAction(cc.repeatForever(cc.sequence(cc.scaleTo(0.7, nrS * 1.06), cc.scaleTo(0.7, nrS))));
        }

        var fbData = ActivityDataManager.instance().getFaceBookData()
        if(fbData && fbData.facebook_group_url && fbData.facebook_group_url != "")
        {
            var fb_group_btn = new cc.MenuItemImage(resPlist.fbGroup, resPlist.fbGroup, this.openFbGroup, this);
            fb_group_btn.setPosition(x, 0);
            menu_player.addChild(fb_group_btn)
            x = x + 105
        }

        if(fbData && fbData.facebook_page_url && fbData.facebook_page_url != "")
        {
            var fb_page_btn = new cc.MenuItemImage(resPlist.fbPage, resPlist.fbPage, this.openFbPage, this);
            fb_page_btn.setPosition(x, 0);
            menu_player.addChild(fb_page_btn)
            x = x + 105
        }

        this._isLoadZhuanPan = true
    },

    // NR: mở Vòng quay Giáng Sinh
    goNoelZhuan: function() {
        var noelData = ActivityDataManager.instance().getNoelZhuan();
        if (!noelData || Cache.getServerTime() > noelData.to_time * 1000)
        {
            ActivityDataManager.instance().setNoelZhuan(null);
            this._isLoadZhuanPan = false;
            NumUnit.prompts(LANSTR.error_42003);
            return;
        }
        // lượt đã quay / lượt miễn phí hôm nay (làm mới lúc 0h) lấy lại từ server rồi mới mở (dữ liệu nạp lúc vào game có thể đã cũ)
        EventDispatcher.shared().addListener(SVRCMD.PlayerLuckyInfo, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, SVRCMD.PlayerLuckyInfo);
            Loading.remove();
            if (!pkgReader.getPkgError(data) && data.data)
                noelData.consume = data.data;
            cc.director.getRunningScene().addChild(new LotteryView(noelData));
        }, this);
        Loading.add();
        Netty.shared().sendPackage(SVRCMD.PlayerLuckyInfo, [noelData.basic.id]);
    },

    goItemZhuan: function() {
        var target = cc.director.getRunningScene();
        var lotteryData = ActivityDataManager.instance().getItemZhuan() || ActivityDataManager.instance().getGoldZhuan() || ActivityDataManager.instance().getStoneZhuan()

        if (null == lotteryData || Cache.getServerTime() > lotteryData.to_time * 1000)
        {
            ActivityDataManager.instance().setGoldZhuan(null)
            ActivityDataManager.instance().setStoneZhuan(null)
            ActivityDataManager.instance().setItemZhuan(null)
            this._isLoadZhuanPan = false
            NumUnit.prompts(LANSTR.error_42003);
            return
        }

        var layer = new LotteryView(lotteryData);
        target.addChild(layer);
    },

    openFbGroup: function()
    {
        var fbData = ActivityDataManager.instance().getFaceBookData()
        if(fbData && fbData.facebook_group_url && fbData.facebook_group_url != "")
        {
            Netty.shared().openWebView(fbData.facebook_group_url, "fb_group");
        }
    },

    openFbPage: function()
    {
        var fbData = ActivityDataManager.instance().getFaceBookData()
        if(fbData && fbData.facebook_page_url && fbData.facebook_page_url != "")
        {
            Netty.shared().openWebView(fbData.facebook_page_url, "fb_page");
        }
    },

    onExit: function() {
        juggler.purge();
        cc.eventManager.removeListener(this);
        if (this.layer_top)
            cc.eventManager.removeListener(this.layer_top);
        if (this._sp_floor)
            cc.eventManager.removeListener(this._sp_floor);
        cc.audioEngine.stopMusic(false);
        EventDispatcher.shared().removeListenerByDelgate(Delgate.delgate_MainScene);
        EventDispatcher.shared().removeListenerByDelgate(this);
        Loading.removeRes(res_main);
        cc.eventManager.removeAllListeners();
        this._super();
    }
});

var MainScene = cc.Scene.extend({
    onEnter: function() {
        this._super();
        if (cc.sys.isNative)
        {
            dgb.Cocos2dxFactory.destroyInstance();
        }
        SoundManager.playMusic(res.mainbgm);

        var layer = new MainSceneLayer();
        this.addChild(layer);
    },

    cleanup: function() {
        cc.eventManager.removeAllListeners();
        this._super();
    }
});

// 聊天窗口当前选中的页签
MainSceneLayer.chatSelectTable = 0;

// 私聊对象名字
MainSceneLayer.chatPrivateName = "";
// 私聊对象id
MainSceneLayer.chatPrivateId = 0;

// 战斗回主界面 关界面不打开 右边菜单
MainSceneLayer.openDropMenu = true;

var LANTERN = {
    TYPE_SYSTEM: 1,      // 系统消息
    TYPE_NINJA_FIGHT: 2, // 忍者争霸战15关通关
    TYPE_BOX: 3,         // 宝箱开出好东西
    TYPE_SHOP_ITEM: 4,   // 商店买到好东西
    TYPE_BEAST: 5,       // xx伙伴激活xx尾 尾兽
    TYPE_ARENA_RANK: 6,  // 进入竞技场前n名
    TYPE_ARENA_LOST: 7,  // xx在竞技场打败你
    TYPE_PLAYER_SAY: 8,  // 玩家喊话
    TYPE_BUY_HERO: 9,    // 抽取到强力英雄
    TYPE_CALL_HERO: 10,  // 召唤到强力英雄
    TYPE_ARENA_WIN: 11,  // 竞技场连胜
    TYPE_TAKE_REWARD: 12// xx抽奖 抽到xx
};

LANTERN.REWARD_ZUAN = 1;    // 大转盘
LANTERN.REWARD_TREE = 2;    // 摇钱树

LANTERN.sysTimes = [];  // 系统走马灯间隔时间数据

/* DEV-only Battle Pass overlay, appended to MainScene.js by the experimental APK builder. */
var BattlePassDevView = BaseLayer.extend({
    ctor:function(){
        this._super();
        this._page=0;
        this._missionPage=0;
        this._tab='rewards';
        this._pending=false;
        this._data=null;
        this._message=NR_T('Đang tải Battle Pass…');
        this._root=null;
        this.render();
        this.request('BattlePassInfo',[]);
    },
    request:function(cmd,args){
        if(this._pending)return;
        this._pending=true;
        var self=this;
        EventDispatcher.shared().removeListenerByDelgate(this,cmd);
        EventDispatcher.shared().addListener(cmd,function(command,pkg){
            EventDispatcher.shared().removeListenerByDelgate(self,cmd);
            self._pending=false;
            if(pkgReader.getPkgError(pkg)){
                self._message=NR_T('Không thực hiện được. Vui lòng thử lại sau.');
            }else{
                self._data=pkg.data;
                self._message='';
            }
            self.render();
        },this);
        Netty.shared().sendPackage(cmd,args);
        this.scheduleOnce(function(){
            if(self._pending){
                self._pending=false;
                self._message=NR_T('Chờ phản hồi quá lâu. Bấm Làm mới để thử lại.');
                self.render();
            }
        },12);
    },
    rect:function(parent,x,y,w,h,color,border){
        var n=cc.DrawNode.create(),c=color||[30,10,9],radius=Math.min(8,h/2,w/2),points=[];
        for(var corner=0;corner<4;corner++){
            var cx=corner===0||corner===3?x+w-radius:x+radius;
            var cy=corner<2?y+h-radius:y+radius;
            for(var step=0;step<=6;step++){
                var angle=(corner*90+step*15)*Math.PI/180;
                points.push(cc.p(cx+radius*Math.cos(angle),cy+radius*Math.sin(angle)));
            }
        }
        var bc = border ? cc.color(215,165,70,220) : cc.color(0,0,0,0);
        n.drawPoly(points,cc.color(c[0],c[1],c[2],255),border?1.2:0,bc);
        parent.addChild(n);
        return n;
    },
    text:function(parent,text,x,y,size,color,align){
        var l=cc.LabelTTF.create(String(text),'Arial',size);
        l.setPosition(x,y);
        var c = color || [255,245,215];
        l.setColor(cc.color(c[0],c[1],c[2]));
        if(align==='left') l.setAnchorPoint(0,0.5);
        else if(align==='right') l.setAnchorPoint(1,0.5);
        else l.setAnchorPoint(0.5,0.5);
        if(l.enableStroke) l.enableStroke(cc.color(30,10,5), 2);
        parent.addChild(l);
        return l;
    },
    art:function(parent,file,x,y,w,h){
        var sprite=cc.Sprite.create('res/battlepass_dev/'+file);
        sprite.setPosition(x+w/2,y+h/2);
        var size=sprite.getContentSize();
        sprite.setScale(Math.min(w/size.width,h/size.height));
        parent.addChild(sprite);
        return sprite;
    },
    purchase:function(kind){
        var d=this._data,e=d&&d.entitlements;
        if(kind==='premium'&&d&&d.premium){
            this._message=NR_T('Bạn đã mở khóa cao cấp.');
            this.render();
            return;
        }
        if(e&&(kind==='xp'?e.xp_uses:e.premium_uses)>0){
            this.request('BattlePassRedeem',[kind]);
            return;
        }
        var popup=NumUnit.confirm(NR_T('Chưa mua hoặc đã hết lượt sử dụng.\nVui lòng mua ')+(kind==='xp'?'+500 EXP':NR_T('gói cao cấp'))+NR_T(' trên Discord.\nFull cấp 30 cần 8.700 EXP.'),null,false);
        popup.setLocalZOrder(10000);
    },
    btn:function(parent,kind,label,x,y,w,h,fn,opts){
        opts=opts||{};
        var n=cc.Node.create();
        n.setPosition(x,y);
        parent.addChild(n);

        var up=UiRes.button_middle_up, down=UiRes.button_middle_down;
        if(kind==='close'){
            up=UiRes.button_close_up;
            down=UiRes.button_close_down;
        }else if(kind==='tab_active'){
            up=UiRes.button_middle_choose;
            down=UiRes.button_middle_choose;
        }else if(kind==='tab_inactive'){
            up=UiRes.button_middle_down;
            down=UiRes.button_middle_down;
        }else if(kind==='gold'){
            up=UiRes.button_middle_up;
            down=UiRes.button_middle_down;
        }else if(kind==='yellow'){
            up=UiRes.button_yellow_up;
            down=UiRes.button_yellow_down;
        }else if(kind==='blue'){
            up=UiRes.button_blue_up;
            down=UiRes.button_blue_down;
        }else if(kind==='arrow_left'){
            up=UiRes.button_arrow_left;
            down=UiRes.button_arrow_left;
        }else if(kind==='arrow_right'){
            up=UiRes.button_arrow_right;
            down=UiRes.button_arrow_right;
        }

        var item=new cc.MenuItemImage(up,down,function(){
            if(!this._pending && fn) fn.call(this);
        },this);
        var size=item.getContentSize();
        if(w&&h){
            item.setScaleX(w/size.width);
            item.setScaleY(h/size.height);
        }else if(w){
            item.setScale(w/size.width);
        }
        var menu=cc.Menu.create(item);
        menu.setPosition(0,0);
        n.addChild(menu);

        if(label){
            var fsize=opts.fontSize||(h&&h<34?12:15);
            var txt=cc.LabelTTF.create(label,'Arial',fsize);
            var tc=opts.color||[255,248,220];
            txt.setColor(cc.color(tc[0],tc[1],tc[2]));
            var sc=opts.stroke||[50,15,8];
            if(txt.enableStroke) txt.enableStroke(cc.color(sc[0],sc[1],sc[2]), opts.strokeWidth||2);
            n.addChild(txt,1);
        }
        return n;
    },
    button:function(parent,label,x,y,w,h,fn,gold){
        return this.btn(parent, gold?'gold':'blue', label, x, y, w, h, fn);
    },
    render:function(){
        if(this._root) this._root.removeFromParent();
        var root=cc.Node.create(),scale=Math.min(WINSIZE.width/1120,WINSIZE.height/628);
        root.setScale(scale);
        root.setPosition(Math.round((WINSIZE.width-1120*scale)/2),Math.round((WINSIZE.height-628*scale)/2));
        this.addChild(root);
        this._root=root;

        var gold=[255,215,90],white=[255,245,225],muted=[210,185,155],cyan=[140,225,245];
        var data=this._data,level=data?data.level:0,xp=data?data.xp:0,xpPerLevel=data?data.season.xpPerLevel:290;
        var days=data?Math.max(0,Math.ceil((data.season.end-data.now)/86400000)):30;

        // Background with pre-rendered lacquer panels
        this.art(root,'background.png',0,0,1120,628);

        // Header Title & Authentic Red Seal Close Button
        this.text(root,NR_T('HÀNH TRÌNH NHẪN GIẢ'),560,598,22,gold);
        this.btn(root,'close',null,1084,594,44,44,function(){this.removeFromParent();});

        // Top Tabs: Active Tab with Silver Cloud Scroll Wings
        this.btn(root,this._tab==='rewards'?'tab_active':'tab_inactive',NR_T('PHẦN THƯỞNG'),455,568,155,50,function(){this._tab='rewards';this.render();},{fontSize:15,color:this._tab==='rewards'?[255,245,220]:[200,180,150],stroke:[50,15,8]});
        this.btn(root,this._tab==='missions'?'tab_active':'tab_inactive',NR_T('NHIỆM VỤ NGÀY'),645,568,155,50,function(){this._tab='missions';this.render();},{fontSize:15,color:this._tab==='missions'?[255,245,220]:[200,180,150],stroke:[50,15,8]});

        // ==========================================
        // LEFT CONTAINER: Premium Pass & Info (x=166)
        // ==========================================
        var lx = 166;
        this.text(root,NR_T('GÓI CAO CẤP'),lx,525,16,gold);
        this.text(root,NR_T('Mở khóa toàn bộ 30 cấp quà!'),lx,502,11,muted);

        // Season artwork: Will of Fire legacy, separate from the navigation badge.
        this.art(root,'season_fire_legacy.png',lx-75,368,150,115);

        // Season & Level Info
        this.text(root,NR_T('MÙA 01: DI SẢN HỎA CHÍ'),lx,340,13,gold);
        this.text(root,NR_T('CÒN ')+days+NR_T(' NGÀY  ·  30 CẤP'),lx,318,11,muted);
        this.text(root,NR_T('CẤP HIỆN TẠI: ')+level,lx,292,16,white);

        // Small EXP bar in left box
        var expRatio = level>=30?1:(xp%xpPerLevel)/xpPerLevel;
        this.rect(root,lx-95,266,190,10,[20,8,8],false);
        this.rect(root,lx-95,266,190*expRatio,10,[245,185,50],false);
        this.text(root,level>=30?NR_T('CẤP TỐI ĐA'):(xp%xpPerLevel)+' / '+xpPerLevel+' EXP',lx,250,11,muted);

        // Left Action Buttons: Authentic Cyan Chakra & Gold Bezel Buttons
        this.btn(root,'blue','+500 EXP'+(data&&data.entitlements?' ('+data.entitlements.xp_uses+NR_T(' lượt)'):''),lx,208,145,46,function(){this.purchase('xp');},{fontSize:13,stroke:[10,45,80]});
        this.btn(root,'gold',data&&data.premium?NR_T('ĐÃ MỞ CAO CẤP'):NR_T('Mở Gói Cao Cấp'),lx,158,165,50,function(){this.purchase('premium');},{fontSize:15,stroke:[70,20,10]});
        this.text(root,NR_T('FULL CẤP 30: 8.700 EXP'),lx,124,10,muted);

        // ==========================================
        // RIGHT CONTAINER: Rewards Track or Missions
        // ==========================================
        if(data){
            if(this._tab==='rewards') this.renderRewards(root,data);
            else this.renderMissions(root,data);
        } else {
            this.text(root,NR_T('Đang tải Battle Pass…'),690,340,18,muted);
        }
    },
    renderRewards:function(root,d){
        var gold=[255,215,90],muted=[210,185,155],cyan=[140,225,245];
        var level=d.level,xp=d.xp,xpPerLevel=d.season.xpPerLevel||290;

        // Top Progress Header (Clean breathing room under tabs)
        this.text(root,NR_T('TIẾN ĐỘ: CẤP ')+level+' / 30',335,532,15,gold,'left');
        this.text(root,(level>=30?'8.700 / 8.700':(xp%xpPerLevel)+' / '+xpPerLevel)+' EXP',1065,532,13,cyan,'right');

        // Top Progress Bar
        var barRatio = level>=30?1:Math.min(1, level/30);
        this.rect(root,335,508,730,12,[22,8,8],false);
        this.rect(root,335,508,730*barRatio,12,[245,185,55],false);

        // Timeline dots and Tier numbers (5 tiers per page: 0..4)
        var start = this._page * 5;
        for(var i=0; i<5; i++){
            var tier = start + i + 1;
            var cx = 450 + i * 133;
            var reached = tier <= level;
            // Node dot
            this.rect(root, cx-5, 480, 10, 10, reached ? [245,185,50] : [70,70,75], false);
            // Label
            this.text(root, NR_T('CẤP ')+tier, cx, 464, 12, reached ? [255,225,100] : [180,160,140]);

            // Slot Cards: Free (Row 1, y=388) & Premium (Row 2, y=270)
            this.rewardSlot(root, d, tier, 'free', cx, 388);
            this.rewardSlot(root, d, tier, 'premium', cx, 270);
        }

        // Track Row Labels on left
        this.text(root,NR_T('MIỄN PHÍ'),350,388,12,cyan);
        this.text(root,NR_T('CAO CẤP'),350,270,12,gold);

        // Bottom Action Bar (y=86)
        this.text(root,NR_T('Làm nhiệm vụ ngày để nhận EXP Battle Pass!'),335,86,12,muted,'left');

        // Pagination: Authentic Game Arrow Sprites
        this.btn(root,'arrow_left',null,695,86,36,30,function(){this._page=Math.max(0,this._page-1);this.render();});
        this.text(root,'Trang '+(this._page+1)+' / 6',750,86,13,gold);
        this.btn(root,'arrow_right',null,805,86,36,30,function(){this._page=Math.min(5,this._page+1);this.render();});

        // Refresh & Claim All: Authentic Blue and Gold Action Buttons
        this.btn(root,'blue',NR_T('Làm mới'),890,86,105,42,function(){this.request('BattlePassInfo',[]);},{fontSize:14,stroke:[10,45,80]});
        this.btn(root,'gold',NR_T('Nhận tất cả'),1015,86,135,46,function(){this.request('BattlePassClaim',[1,'all']);},{fontSize:15,stroke:[70,20,10]});

        if(this._pending || this._message){
            this.text(root,this._pending?NR_T('Đang xử lý…'):this._message,690,120,12,cyan);
        }
    },
    rewardSlot:function(root,d,tier,track,cx,cy){
        var premium = track==='premium', reward = d.tiers[tier-1][track], claimed = false;
        for(var c=0; c<d.claims.length; c++){
            if(d.claims[c].tier===tier && d.claims[c].track===track) claimed=true;
        }
        var ready = tier<=d.level && (!premium||d.premium) && !claimed;

        // Slot Frame Sprite (122 x 110) centered at (cx, cy)
        var slotFile = claimed ? 'claimed.png' : (premium ? 'premium.png' : 'free.png');
        this.art(root, slotFile, cx - 61, cy - 55, 122, 110);

        // Item Icon (48 x 48) at (cx, cy + 18)
        try {
            var cfg = Config.item[reward.itemId];
            var icon = cc.Sprite.create(reward.kind==='sp'?UiRes.icon_food:'#item_' + cfg.icon_id + '.jpg');
            icon.setPosition(cx, cy + 18);
            var size = icon.getContentSize();
            icon.setScale(Math.min(46/size.width, 46/size.height));
            root.addChild(icon);
        } catch(ignore){}

        // Amount Label at bottom-right of icon
        if(reward.amount > 1){
            this.text(root, '×' + reward.amount, cx + 20, cy + 4, 11, [255,235,160]);
        }

        // Item Name at (cx, cy - 14)
        var name = this.text(root, reward.name, cx, cy - 14, 11, [255,245,225]);
        if(name.getContentSize().width > 105){
            name.setScale(105 / name.getContentSize().width);
        }

        // Action: Clean Golden Claim Button if ready; Sleek Status Badges if locked; No button if claimed
        if(claimed){
            // Already claimed: Handled by claimed.png seal stamp
        } else if(ready){
            this.btn(root, 'yellow', NR_T('NHẬN'), cx, cy - 36, 76, 28, function(){
                this.request('BattlePassClaim', [tier, track]);
            }, { fontSize: 13, stroke: [70, 20, 10], strokeWidth: 2 });
        } else if(premium && !d.premium){
            this.rect(root, cx - 36, cy - 45, 72, 18, [30, 10, 8], false);
            this.text(root, NR_T('CHƯA MỞ'), cx, cy - 36, 11, [240, 190, 80]);
        } else {
            this.rect(root, cx - 36, cy - 45, 72, 18, [20, 8, 8], false);
            this.text(root, NR_T('CẤP ') + tier, cx, cy - 36, 11, [160, 210, 240]);
        }
    },
    renderMissions:function(root,d){
        // Title & Header info
        this.text(root,NR_T('DANH SÁCH NHIỆM VỤ NGÀY'),335,535,15,[255,215,90],'left');
        this.text(root,NR_T('Tổng cộng: +580 EXP mỗi ngày'),1065,535,13,[140,225,245],'right');

        // Scrollable Mission List (ccui.ScrollView)
        var scroll_W = 735, scroll_H = 415;
        var scroll = ccui.ScrollView.create();
        scroll.setDirection(ccui.ScrollView.DIR_VERTICAL);
        scroll.setTouchEnabled(true);
        scroll.setBounceEnabled(true);
        if(scroll.setClippingType && ccui.Layout && ccui.Layout.CLIPPING_SCISSOR){
            scroll.setClippingType(ccui.Layout.CLIPPING_SCISSOR);
        }
        scroll.setSize(cc.size(scroll_W, scroll_H));
        scroll.setPosition(332, 110);
        root.addChild(scroll);

        var list = d.missions || [];
        var itemH = 58, itemGap = 8, itemStep = itemH + itemGap;
        var totalH = Math.max(scroll_H, list.length * itemStep + 6);
        scroll.setInnerContainerSize(cc.size(scroll_W, totalH));

        for(var i=0; i<list.length; i++){
            var m = list[i];
            var iy = totalH - (i + 1) * itemStep + 4;

            // Compact Mission Box
            var bgCol = m.completed ? [45, 20, 12] : [32, 12, 10];
            this.rect(scroll, 2, iy, scroll_W - 6, itemH, bgCol, true);

            // Mission Name & Description
            var nameCol = m.completed ? [255, 225, 100] : [255, 245, 225];
            this.text(scroll, m.name, 20, iy + 39, 15, nameCol, 'left');
            this.text(scroll, m.description, 20, iy + 18, 12, [200, 180, 155], 'left');

            // EXP Reward
            this.text(scroll, '+' + m.xp + ' EXP', 480, iy + 29, 14, [255, 215, 90]);

            // Progress (e.g. 2 / 3)
            var progCol = m.completed ? [140, 240, 160] : [140, 225, 245];
            this.text(scroll, m.progress + ' / ' + m.target, 575, iy + 29, 14, progCol);

            // Status Badge
            if(m.completed){
                this.rect(scroll, 638, iy + 14, 82, 30, [30, 80, 45], false);
                this.text(scroll, NR_T('ĐÃ XONG'), 679, iy + 29, 12, [180, 255, 200]);
            } else {
                this.rect(scroll, 638, iy + 14, 82, 30, [45, 25, 18], false);
                this.text(scroll, NR_T('ĐANG LÀM'), 679, iy + 29, 12, [225, 185, 140]);
            }
        }

        // Bottom Action Bar: Info + Refresh Button
        this.text(root,NR_T('Reset 00:00 hàng ngày (giờ VN)  ·  Cuộn để xem toàn bộ nhiệm vụ'),335,86,12,[210,185,155],'left');
        this.btn(root,'blue',NR_T('Làm mới'),1010,86,115,42,function(){this.request('BattlePassInfo',[]);},{fontSize:14,stroke:[10,45,80]});
    },
    onExit:function(){
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    }
});

(function(){
function badgeSprite(pressed){
    // Ignore transparent padding in the supplied 1792x2400 artwork so the
    // visible badge, rather than its empty canvas, matches neighboring icons.
    var sprite=cc.Sprite.create('res/battlepass_dev/icon.png',cc.rect(108,146,1577,1604));
    if(pressed) sprite.setColor(cc.color(210,180,140));
    return sprite;
}
function installBadge(layer){
    return; // bản local: bỏ nút BATTLE PASS ở màn chính
    var host=layer.zhuangPanMenu;
    if(!host||host._battlePassBadge) return;
    var children=host.getChildren();
    for(var i=0;i<children.length;i++){
        if(children[i].getPositionX()>=100) children[i].setPositionX(children[i].getPositionX()+105);
    }
    var item=new cc.MenuItemSprite(badgeSprite(false),badgeSprite(true),function(){
        cc.director.getRunningScene().addChild(new BattlePassDevView(),9999);
    },layer);
    item.setPosition(105,0);
    var badgeSize=item.getContentSize();
    item.setScale(75/Math.max(badgeSize.width,badgeSize.height));
    try {
        var effect = NumUnit.onEffectforever(item, badgeSize.width/2, badgeSize.height/2, "skeleton_main_recharge", "texture_main_recharge", "effect_main_recharge");
        if(effect) effect.setScale(1.05*Math.max(badgeSize.width,badgeSize.height)/500);
    } catch(ignore){}
    host.addChild(item);
    host._battlePassBadge=item;
}
var update=MainSceneLayer.prototype.updateZhuanPanPos;
MainSceneLayer.prototype.updateZhuanPanPos=function(){
    update.apply(this,arguments);
    installBadge(this);
};
var enter=MainSceneLayer.prototype.onEnter;
MainSceneLayer.prototype.onEnter=function(){
    enter.apply(this,arguments);
    installBadge(this);
};
})();

/* Team raid UI; appended to MainScene.js so packaged clients need no jsList changes. */
var RaidTeam = {
    offset:0,
    seen:{},
    open:function(){if(this.view)return;this.view=new RaidTeamView();cc.director.getRunningScene().addChild(this.view,10000);},
    installReplay:function(){
        if(ReplayLayer.prototype._raidInstalled)return;
        ReplayLayer.prototype._raidInstalled=true;
        var ready=ReplayLayer.prototype.onDataReady,render=ReplayLayer.prototype.render,end=ReplayLayer.prototype.onBattleEnd;
        ReplayLayer.prototype.onDataReady=function(){
            this.timepoint=0;this.endViewadded=false;
            ready.apply(this,arguments);
            if(this.bm._raid){if(this._btn_speed)this._btn_speed.setVisible(false);BattleManager.shared().setSpeed(1);this._raidCountdown=new cc.LabelTTF(NR_T('Đang chờ đồng đội…'),'Arial',24);this._raidCountdown.setPosition(cc.winSize.width/2,cc.winSize.height-100);this.addChild(this._raidCountdown,999);}
        };
        ReplayLayer.prototype.render=function(dt){
            var raid=this.bm&&this.bm._raid;
            if(!raid)return render.apply(this,arguments);
            this.renderView(dt);this._characterLayer.updateZOrder(dt);
            var elapsed=Math.max(0,Date.now()+RaidTeam.offset-raid.playAt),max=this.bm.replaydata.data.maxframetime;
            var target=Math.min(max,Math.floor(elapsed/16)*16),steps=0;
            if(this._raidCountdown){var wait=raid.playAt-Date.now()-RaidTeam.offset;this._raidCountdown.setVisible(wait>0);if(wait>0)this._raidCountdown.setString(NR_T('Bắt đầu sau ')+Math.ceil(wait/1000)+NR_T(' giây'));}
            // Catch up event-by-event, including summons/revives; never skip directly to HP snapshots.
            while(this.timepoint+16<=target&&steps++<240){this.timepoint+=16;this._time=Math.max(0,max-this.timepoint);this.refreshPosHpMp();this.dispatchAction();}
            this.onCountdown();
            if(elapsed>=max&&this.timepoint+16>max&&!this.endViewadded){this.endViewadded=true;this.onBattleEnd();}
        };
        ReplayLayer.prototype.onBattleEnd=function(){
            if(!this.bm._raid)return end.apply(this,arguments);
            this.unschedule(this.render);this.battleEnded=true;
            var r=this.bm._raid,layer=new cc.LayerColor(cc.color(12,18,30,235));
            var label=new cc.LabelTTF((r.win?NR_T('CHIẾN THẮNG'):NR_T('CHƯA HẠ ĐƯỢC BOSS'))+'\n'+(r.win?NR_T('Mỗi thành viên nhận 20 kẹo'):NR_T('Không nhận thưởng'))+NR_T('\nTổng sát thương: ')+r.damage,'Arial',26);
            label.setPosition(cc.winSize.width/2,cc.winSize.height/2+55);layer.addChild(label);
            var button=new cc.MenuItemFont(NR_T('Về phòng Raid'),function(){RaidTeam._reopen=true;Loading.loadRes(res_main,function(){cc.director.runScene(new MainScene());});});
            var menu=new cc.Menu(button);menu.setPosition(cc.winSize.width/2,cc.winSize.height/2-65);layer.addChild(menu);this.addChild(layer,9999);
        };
    },
    play:function(data){
        try{
            var replay=JSON.parse(data.fightData);if(!replay.bm||!(replay.maxframetime>0))throw Error(NR_T('Replay rỗng'));
            var bm=BattleModle.getModleFromString(replay.bm.split(','));
            bm.atk_name=NR_T('Đội Raid ')+data.room.code;bm.def_name='Raid Boss';bm.atk_lv=bm.def_lv=1;
            var rpd=new ReplayData(bm);rpd.data=replay;bm.replaydata=rpd;bm.result=replay.result;bm._raid=data.room;bm.resetForReplay();
            RaidTeam.installReplay();var bg=Cache.pkBg||'res/background/bg_1001.jpg';
            Loading.loadRes(NumUnit.prepareLoadingRes([bm]).concat(res_fight).concat([bg]),function(){RaidTeam.seen[data.room.raidId]=true;var scene=new ReplayScene();scene.setReplayData(bg,bm,false);cc.director.runScene(scene);});
        }catch(e){NumUnit.prompts(NR_T('Không mở được replay Raid. Vào lại phòng để thử lại.'));}
    }
};
var RaidTeamView=BaseLayer.extend({
    ctor:function(){this._super();this._pending=false;this._data=null;this._msg=NR_T('Đang tải…');this._heroPage=0;this._bossId=1;this._code='';this._loadingReplay=false;this.renderRaid();this.requestRaid('RaidInfo',[]);this.schedule(this.pollRaid,1);},
    pollRaid:function(){if(!this._pending&&!this._loadingReplay&&!this._picker)this.requestRaid('RaidInfo',[]);},
    requestRaid:function(cmd,args){
        if(this._pending)return;this._pending=true;var self=this,sent=Date.now();
        var timeout=function(){if(self._pending){self._pending=false;EventDispatcher.shared().removeListenerByDelgate(self,cmd);self._msg=NR_T('Mất kết nối. Đang thử lại…');self.renderRaid();}};
        EventDispatcher.shared().addListener(cmd,function(command,packet){
            EventDispatcher.shared().removeListenerByDelgate(self,cmd);self.unschedule(timeout);self._pending=false;
            if(pkgReader.getPkgError(packet)){self._msg=(packet&&packet.msg)||NR_T('Không thực hiện được. Kiểm tra phòng, ninja hoặc chìa khóa sắt.');self.renderRaid();return;}
            var d=packet.data;RaidTeam.offset=d.serverNow-(sent+Date.now())/2;var previous=self._data;self._data=d;self._msg='';
            if(cmd==='RaidReplay'){self._loadingReplay=true;self.unschedule(self.pollRaid);RaidTeam.play(d);return;}
            if(cmd!=='RaidInfo'||!previous||JSON.stringify(previous.room)!==JSON.stringify(d.room)||previous.keyCount!==d.keyCount)self.renderRaid();
            if(d.room&&d.room.state==='replay'&&!self._loadingReplay&&!RaidTeam.seen[d.room.raidId])self.requestRaid('RaidReplay',[]);
        },this);
        Netty.shared().sendPackage(cmd,args);this.scheduleOnce(timeout,cmd==='RaidStart'?125:12);
    },
    txt:function(root,text,x,y,size,color){var n=new cc.LabelTTF(String(text),'Arial',size||18);n.setPosition(x,y);n.setColor(color||cc.color(240,226,195));root.addChild(n);return n;},
    button:function(root,text,x,y,callback){var n=new cc.MenuItemFont(text,callback,this);n.setFontSize(20);var menu=new cc.Menu(n);menu.setPosition(x,y);root.addChild(menu);return n;},
    renderRaid:function(){
        if(this._root)this._root.removeFromParent(true);var root=this._root=new cc.LayerColor(cc.color(13,22,36,250),1080,610);root.setIgnoreAnchorPointForPosition(false);root.setAnchorPoint(.5,.5);root.setPosition(cc.winSize.width/2,cc.winSize.height/2);root.setScale(Math.min(cc.winSize.width/1120,cc.winSize.height/650));this.addChild(root);
        this.txt(root,NR_T('RAID BOSS · HỢP CHIẾN'),540,565,30);this.button(root,NR_T('Đóng'),1005,565,function(){this.removeFromParent(true);});
        var d=this._data,r=d&&d.room;
        this.txt(root,NR_T('Mỗi người 1 ninja · 2-5 người · Thắng +20 kẹo/người · 1 chìa khóa sắt/người/trận'),540,525,18);
        this.txt(root,NR_T('Chìa khóa sắt: ')+(d?d.keyCount:0)+NR_T(' · Không giới hạn lượt/ngày'),540,492,16);
        if(this._msg)this.txt(root,this._msg,540,455,16,cc.color(255,170,90));
        if(!r){
            var names=[NR_T('Raid Thường'),'Raid Tinh Anh',NR_T('Raid Huyền Thoại')];this.txt(root,NR_T('Chọn Boss: ')+names[this._bossId-1],325,380,23);
            this.button(root,NR_T('Đổi Boss'),325,330,function(){this._bossId=this._bossId%3+1;this.renderRaid();});
            this.button(root,NR_T('TẠO PHÒNG'),325,260,function(){this.requestRaid('RaidCreate',[this._bossId]);});
            this.txt(root,NR_T('Nhập mã phòng của bạn bè'),790,380,21);
            var edit=this._input=new cc.EditBox(cc.size(240,50),new cc.Scale9Sprite(UiRes.button_blue_up));edit.setPosition(790,320);edit.setFontSize(24);edit.setMaxLength(6);edit.setPlaceHolder(NR_T('Mã phòng 6 số'));edit.setString(this._code);edit.setDelegate({editBoxTextChanged:function(box,text){this._code=text;}.bind(this)});root.addChild(edit);
            this.button(root,NR_T('VÀO PHÒNG'),790,250,function(){this._code=this._input.getString();this.requestRaid('RaidJoin',[this._code]);});
            this.txt(root,NR_T('Tạo phòng → gửi mã → góp ninja → chủ phòng bắt đầu'),540,140,20);return;
        }
        this.txt(root,NR_T('MÃ PHÒNG: ')+r.code+'   ·   '+['',NR_T('Thường'),'Tinh Anh',NR_T('Huyền Thoại')][r.bossId],540,445,24,cc.color(255,207,90));
        for(var i=0;i<5;i++){var m=r.members[i],y=390-i*43;this.txt(root,m?((m.playerId===r.hostId?'★ ':'')+m.name+'  ·  '+(m.heroId?this.heroName(m.heroId):NR_T('Chưa chọn ninja'))):NR_T('- Chờ đồng đội -'),300,y,18);}
        if(r.state==='waiting'){
            var heroes=gamePlayer.getHeros||[],pages=Math.max(1,Math.ceil(heroes.length/5));this._heroPage=Math.min(this._heroPage,pages-1);
            this.txt(root,NR_T('CHỌN NINJA CỦA BẠN'),800,390,20);
            for(var j=0;j<5;j++){var hero=heroes[this._heroPage*5+j];if(hero)(function(h,index,self){self.button(root,self.heroName(h.id),800,345-index*36,function(){self.requestRaid('RaidSelect',[h.id]);});})(hero,j,this);}
            this.button(root,'‹',700,140,function(){this._heroPage=(this._heroPage+pages-1)%pages;this.renderRaid();});this.txt(root,(this._heroPage+1)+'/'+pages,800,140,16);this.button(root,'›',900,140,function(){this._heroPage=(this._heroPage+1)%pages;this.renderRaid();});
            if(r.hostId===gamePlayer.id)this.button(root,NR_T('BẮT ĐẦU'),540,70,function(){this._msg=NR_T('Đang chốt đội hình và tính trận…');this.requestRaid('RaidStart',[]);this.renderRaid();});
            else this.txt(root,NR_T('Chờ chủ phòng bắt đầu'),540,70,19);
        }else if(r.state==='replay'&&RaidTeam.seen[r.raidId]){
            this.txt(root,r.win?NR_T('THẮNG · Đã nhận 20 kẹo'):NR_T('THUA · Không nhận thưởng'),800,320,20);
            this.txt(root,NR_T('Tổng sát thương: ')+r.damage,800,270,18);
            this.txt(root,NR_T('Rời phòng để lập đội đánh lượt mới'),800,220,16);
        }else this.txt(root,r.state==='simulating'?NR_T('Đang tính trận… Cả đội vui lòng chờ.'):NR_T('Đang tải replay chung…'),800,300,19);
        this.button(root,NR_T('Rời phòng'),150,70,function(){this.requestRaid('RaidLeave',[]);});
    },
    heroName:function(id){var list=gamePlayer.getHeros||[];for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i].name||('Ninja '+id);try{return ConfigHero.getConfig(id).name||('Ninja '+id);}catch(ignore){return 'Ninja '+id;}},
    onExit:function(){if(RaidTeam.view===this)RaidTeam.view=null;this.unscheduleAllCallbacks();EventDispatcher.shared().removeListenerByDelgate(this);this._super();}
});
(function(){
    function eventSprite(pressed){
        var boss=Config.hero[16101];
        var sprite=cc.Sprite.create();sprite.setContentSize(cc.size(100,100));
        var rim=cc.DrawNode.create();
        rim.drawDot(cc.p(50,54),46,cc.color(239,190,82));
        rim.drawDot(cc.p(50,54),42,cc.color(67,38,18));
        sprite.addChild(rim);
        var stencil=cc.DrawNode.create();stencil.drawDot(cc.p(50,54),39,cc.color(255,255,255));
        var clip=cc.ClippingNode.create();clip.setStencil(stencil);clip.setAlphaThreshold(0.5);
        var portrait=cc.Sprite.create(SoloUI.portraitRes(17000,1)||('#head_'+boss.icon+'.jpg'));
        portrait.setScale(portrait.width>0&&portrait.height>0?80/Math.min(portrait.width,portrait.height):1);portrait.setPosition(50,54);
        if(!(portrait.width>0)){try{Loading.addPlist(res_map);}catch(e1){}var p2=null;try{p2=cc.Sprite.create(SoloUI.portraitRes(17000,1)||('#head_'+boss.icon+'.jpg'));}catch(e2){}if(p2&&p2.width>0){portrait=p2;portrait.setScale(80/Math.min(portrait.width,portrait.height));portrait.setPosition(50,54);}}
        if(portrait.width>0){portrait.setScale(56/Math.min(portrait.width,portrait.height));sprite.addChild(portrait);}else{var face=cc.DrawNode.create();face.drawDot(cc.p(50,54),39,cc.color(190,48,40));face.drawDot(cc.p(37,60),7,cc.color(255,230,120));face.drawDot(cc.p(63,60),7,cc.color(255,230,120));face.drawDot(cc.p(37,60),3,cc.color(40,10,10));face.drawDot(cc.p(63,60),3,cc.color(40,10,10));try{face.drawPoly([cc.p(22,76),cc.p(30,98),cc.p(40,80)],cc.color(240,220,170),0,cc.color(0,0,0,0));face.drawPoly([cc.p(78,76),cc.p(70,98),cc.p(60,80)],cc.color(240,220,170),0,cc.color(0,0,0,0));face.drawPoly([cc.p(34,40),cc.p(50,32),cc.p(66,40),cc.p(50,46)],cc.color(250,240,230),0,cc.color(0,0,0,0));}catch(e3){}sprite.addChild(face);}
        var label=new cc.LabelTTF('RAID BOSS','Arial',19);
        label.setPosition(50,-8);
        label.setColor(cc.color(255,224,142));
        label.enableStroke(cc.color(45,22,10),2);
        sprite.addChild(label);
        if(pressed)sprite.setColor(cc.color(190,190,190));
        return sprite;
    }
    RaidTeam.installEventEntry=function(layer){
        return; // bản local: bỏ nút RAID BOSS và SOLO ở màn chính
        var host=layer.zhuangPanMenu;
        if(!host||host._raidEventEntry)return;
        // Reserve the first event slot, directly after the main Activity buttons.
        var children=host.getChildren();
        for(var i=0;i<children.length;i++)children[i].setPositionX(children[i].getPositionX()+210);
        var item=new cc.MenuItemSprite(eventSprite(false),eventSprite(true),function(){RaidSolo.open();},layer);
        item.setPosition(0,0);
        var size=item.getContentSize();
        item.setScale(72/Math.max(size.width,size.height));
        host.addChild(item);
        var soloItem=SoloTeam.makeItem(layer);soloItem.setPosition(105,0);host.addChild(soloItem);host._soloEntry=soloItem;
        host._raidEventEntry=item;
        // Keep later event icons on screen when more activities are enabled.
        var columns=Math.max(1,Math.floor((cc.winSize.width-host.getPositionX()-48)/105)+1);
        children=host.getChildren();
        for(var j=0;j<children.length;j++){
            var slot=Math.round(children[j].getPositionX()/105);
            children[j].setPosition((slot%columns)*105,-Math.floor(slot/columns)*100);
        }
    };
    var update=MainSceneLayer.prototype.updateZhuanPanPos;
    MainSceneLayer.prototype.updateZhuanPanPos=function(){
        if(update)update.apply(this,arguments);
        RaidTeam.installEventEntry(this);
    };
    var enter=MainSceneLayer.prototype.onEnter;
    MainSceneLayer.prototype.onEnter=function(){enter.apply(this,arguments);RaidTeam.installEventEntry(this);if(RaidTeam._reopen){RaidTeam._reopen=false;this.scheduleOnce(function(){RaidTeam.open();},.3);}};
})();

/* Existing game sprites and the chapter hero-card component; no external UI assets. */
RaidTeamView.prototype.panel=function(parent,x,y,w,h,color){
    var n=new cc.LayerColor(color||cc.color(24,34,42,235),w,h);n.setPosition(x,y);parent.addChild(n);
    var frame=cc.Scale9Sprite.createWithSpriteFrameName('aboard_bag.png',cc.rect(12,12,16,16));frame.setContentSize(cc.size(w,h));frame.setAnchorPoint(cc.p(0,0));frame.setPosition(0,0);n.addChild(frame);return n;
};
RaidTeamView.prototype.image=function(parent,resource,x,y,w,h){
    var n;try{n=cc.Sprite.create(resource);}catch(ignore){}if(!n)return null;
    n.setPosition(x,y);n.setScale(Math.min(w/n.width,h/n.height));parent.addChild(n);return n;
};
RaidTeamView.prototype.action=function(parent,text,x,y,callback,enabled,w){
    var item=new cc.MenuItemImage(UiRes.button_middle_up,UiRes.button_middle_down,callback,this);item.setScaleX((w||180)/item.width);item.setScaleY(48/item.height);
    var menu=new cc.Menu(item);menu.setPosition(x,y);parent.addChild(menu);
    var label=this.txt(parent,text,x,y,19);if(enabled===false){item.setEnabled(false);item.setColor(cc.color(110,110,110));label.setColor(cc.color(155,155,155));}return item;
};
RaidTeamView.prototype.heroName=function(id){var h=Config.hero[id];return h&&h.name?h.name:'Ninja '+id;};
RaidTeamView.prototype.portrait=function(parent,id,quality,x,y,size){
    if(!id)return;var resource=Hero.getIconByHeroIdNQuality(id,quality||1);if(!resource){var h=Config.hero[id];resource=h?'#head_'+h.icon+'.jpg':null;}
    if(resource){if(String(resource).charAt(0)!=='#')resource='#head_'+resource+'.jpg';this.image(parent,resource,x,y,size,size);this.image(parent,'#head_quality_'+Math.max(1,Math.min(quality||1,25))+'.png',x,y,size+8,size+8);}
};
RaidTeamView.prototype.openHeroPicker=function(){
    if(this._picker||this._pending)return;var self=this,room=this._data&&this._data.room;if(!room||room.state!=='waiting')return;
    var selected=0;for(var i=0;i<room.members.length;i++)if(room.members[i].playerId===gamePlayer.id)selected=room.members[i].heroId;
    // Loading.loadRes replaces the whole scene; a popup must only populate the frame cache.
    Loading.addPlist(res_map);self._picker=new RaidHeroPicker(self,selected);self.addChild(self._picker,200);
};
RaidTeamView.prototype.renderRaid=function(){
    if(this._root)this._root.removeFromParent(true);
    var root=this._root=new cc.LayerColor(cc.color(13,20,25,252),1080,610);root.setIgnoreAnchorPointForPosition(false);root.setAnchorPoint(.5,.5);root.setPosition(cc.winSize.width/2,cc.winSize.height/2);root.setScale(Math.min(cc.winSize.width/1120,cc.winSize.height/650));this.addChild(root);
    var bg=this.image(root,'res/background/bg_1001.jpg',540,305,1080,610);if(bg){bg.setScaleX(1080/bg.width);bg.setScaleY(610/bg.height);bg.setOpacity(70);}
    this.panel(root,16,16,1048,578,cc.color(15,22,28,135));this.panel(root,20,512,1040,78,cc.color(31,39,42,230));
    this.txt(root,NR_T('RAID BOSS · HỢP CHIẾN'),540,557,29,cc.color(255,218,142));
    this.txt(root,NR_T('Mỗi người 1 ninja  ·  2-5 người  ·  Mỗi trận tốn 1 chìa khóa sắt/người · Không giới hạn lượt'),540,525,16);
    var close=new cc.MenuItemImage(UiRes.button_close_up,UiRes.button_close_down,function(){this.removeFromParent(true);},this);var cm=new cc.Menu(close);cm.setPosition(1020,557);root.addChild(cm);
    var d=this._data,r=d&&d.room;this.txt(root,NR_T('Chìa khóa sắt: ')+(d?d.keyCount:0),145,488,18);this.txt(root,NR_T('Thắng: 20 kẹo / người'),865,488,18,cc.color(255,213,105));
    if(!r){
        this.panel(root,42,123,478,335);this.panel(root,548,123,488,335);
        this.txt(root,NR_T('LẬP ĐỘI RAID'),281,428,23);this.txt(root,NR_T('VÀO PHÒNG BẠN BÈ'),792,428,23);
        var bossIds=[17000,17001,17002],names=[NR_T('Raid Thường'),'Raid Tinh Anh',NR_T('Raid Huyền Thoại')];
        this.portrait(root,bossIds[this._bossId-1],1,160,302,110);this.txt(root,names[this._bossId-1],355,340,22);this.txt(root,NR_T('Chọn độ khó phù hợp với đội'),355,306,15);
        this.action(root,'‹',286,258,function(){this._bossId=(this._bossId+1)%3+1;this.renderRaid();},true,64);this.action(root,'›',421,258,function(){this._bossId=this._bossId%3+1;this.renderRaid();},true,64);
        this.action(root,NR_T('TẠO PHÒNG'),281,175,function(){this.requestRaid('RaidCreate',[this._bossId]);},!this._pending&&d&&d.keyCount>=1,230);
        this.txt(root,NR_T('Nhập mã 6 số do chủ phòng gửi'),792,360,18);
        var edit=this._input=new cc.EditBox(cc.size(280,60),new cc.Scale9Sprite(UiRes.button_blue_up));edit.setPosition(792,292);edit.setFontSize(28);edit.setMaxLength(6);edit.setPlaceHolder(NR_T('Mã phòng'));edit.setString(this._code);edit.setDelegate({editBoxTextChanged:function(box,text){this._code=text;}.bind(this)});root.addChild(edit);
        this.action(root,NR_T('VÀO PHÒNG'),792,175,function(){this._code=this._input.getString();this.requestRaid('RaidJoin',[this._code]);},!this._pending&&d&&d.keyCount>=1,230);
        this.txt(root,this._msg||NR_T('Gửi mã cho bạn bè → mỗi người chọn 1 ninja → bắt đầu'),540,72,18);return;
    }
    this.panel(root,42,382,994,78);this.portrait(root,[17000,17001,17002][r.bossId-1],1,91,421,54);
    this.txt(root,['',NR_T('Raid Thường'),'Raid Tinh Anh',NR_T('Raid Huyền Thoại')][r.bossId],280,433,21,cc.color(255,215,130));this.txt(root,NR_T('Đội ')+r.members.length+NR_T('/5 người'),280,407,16);
    this.txt(root,NR_T('MÃ PHÒNG'),803,437,14);this.txt(root,r.code,803,407,28,cc.color(255,221,116));
    var mine=null;for(var i=0;i<5;i++){
        var m=r.members[i],x=42+i*202,card=this.panel(root,x,127,186,238,m&&m.playerId===gamePlayer.id?cc.color(38,54,48,245):cc.color(25,33,40,245));
        if(!m){this.txt(card,'+',93,145,48,cc.color(109,122,124));this.txt(card,NR_T('Chờ đồng đội'),93,73,17);this.txt(card,NR_T('Gửi mã để mời bạn'),93,42,13);continue;}
        if(m.playerId===gamePlayer.id)mine=m;
        var hd=this.image(card,gamePlayer.getIcon(m.icon||1010020),32,202,40,40);var fr=this.image(card,gamePlayer.getFrame(m.icon||1010020),32,202,44,44);if(hd&&fr)fr.setScale(hd.getScale()); // NR: khung cùng tỉ lệ avatar (khung Top Server to hơn khung thường: ép 44px làm khung teo, avatar lòi ra)
        var name=this.txt(card,m.name,116,208,16);if(name.width>116)name.setScale(116/name.width);this.txt(card,'Lv.'+(m.level||1)+(m.playerId===r.hostId?NR_T(' · Chủ phòng'):''),116,184,12,cc.color(223,187,109));
        if(m.heroId){this.portrait(card,m.heroId,m.heroQuality,93,119,84);var hn=this.txt(card,this.heroName(m.heroId),93,57,17);if(hn.width>170)hn.setScale(170/hn.width);this.txt(card,m.hasEntryKey?NR_T('Đã chọn · Đủ chìa'):NR_T('Thiếu chìa khóa sắt'),93,31,13,m.hasEntryKey?cc.color(141,231,164):cc.color(255,151,110));}
        else{this.image(card,UiRes.kuang_ninja,93,119,88,88);this.txt(card,'+',93,120,38);this.txt(card,NR_T('Đang chọn ninja'),93,45,15,cc.color(232,197,133));}
        if(m.playerId===gamePlayer.id&&r.state==='waiting'){var hit=new cc.MenuItemFont('                     \n                     \n                     ',this.openHeroPicker,this);hit.setFontSize(22);var hm=new cc.Menu(hit);hm.setPosition(93,115);card.addChild(hm);}
    }
    if(r.state==='waiting'){
        this.action(root,mine&&mine.heroId?NR_T('ĐỔI NINJA'):NR_T('CHỌN NINJA'),540,88,this.openHeroPicker,!this._pending,220);
        var ready=r.members.length>=2&&r.members.every(function(m){return !!m.heroId&&m.hasEntryKey;});
        if(r.hostId===gamePlayer.id)this.action(root,NR_T('BẮT ĐẦU'),883,73,function(){this._msg=NR_T('Đang chốt đội hình…');this.requestRaid('RaidStart',[]);this.renderRaid();},ready&&!this._pending,230);
        else this.txt(root,NR_T('Chờ chủ phòng bắt đầu'),878,73,17);
        this.txt(root,this._msg||(ready?NR_T('Đội hình đã đủ điều kiện xuất trận'):NR_T('Cần ít nhất 2 người, mỗi người chọn ninja và có 1 chìa khóa sắt')),540,42,15);
    }else this.txt(root,r.state==='simulating'?NR_T('Đang tính trận…'):(r.win?NR_T('CHIẾN THẮNG · Đã nhận 20 kẹo'):NR_T('Trận kết thúc · Chưa hạ được boss')),675,75,20);
    this.action(root,NR_T('RỜI PHÒNG'),171,73,function(){this.requestRaid('RaidLeave',[]);},r.state!=='simulating'&&!this._pending,200);
};
/* Reuse the chapter selector board, filters and FightEmbattleHeroItem cards. No chapter RPC/state writes. */
var RaidHeroPicker=BaseLayer.extend({
    ctor:function(owner,heroId){this._super();this.owner=owner;this.selected=heroId||0;this.filter=0;this.renderPicker();EventDispatcher.shared().addListener(EventConst.chooseHero,function(cmd,data){if(!data||!data[0])return;this.selected=data[0].id;this.drawHeroes();this.updatePreview();},this);},
    renderPicker:function(){
        var root=this.root=new cc.LayerColor(cc.color(12,17,23,253),1080,610);root.setIgnoreAnchorPointForPosition(false);root.setAnchorPoint(.5,.5);root.setPosition(cc.winSize.width/2,cc.winSize.height/2);root.setScale(Math.min(cc.winSize.width/1120,cc.winSize.height/650));this.addChild(root);
        this.owner.panel(root,45,501,990,68,cc.color(17,30,44,220));this.owner.txt(root,NR_T('CHỌN NINJA THAM GIA RAID'),540,542,26,cc.color(255,221,144));this.owner.txt(root,NR_T('Chọn 1 ninja của bạn · Xác nhận để góp vào đội'),540,517,15);
        this.owner.panel(root,45,151,760,334,cc.color(10,22,36,220));this.owner.panel(root,821,151,214,334,cc.color(16,30,45,235));
        this.owner.txt(root,NR_T('VỊ TRÍ NINJA'),928,461,18,cc.color(255,221,144));this.filterButtons=[];
        var labels=[NR_T('Tất cả'),NR_T('Hàng trước'),NR_T('Hàng giữa'),NR_T('Hàng sau')];for(var i=0;i<4;i++)(function(index,self){self.filterButtons.push(self.owner.action(root,labels[index],928,413-index*65,function(){self.filter=index;self.drawHeroes();},true,174));})(i,this);
        this.scroll=ccui.ScrollView.create();this.scroll.setDirection(ccui.ScrollView.DIR_VERTICAL);this.scroll.setTouchEnabled(true);this.scroll.setSize(cc.size(736,310));this.scroll.setPosition(57,163);this.scroll.setClippingEnabled(true);root.addChild(this.scroll);
        this.owner.panel(root,45,42,990,92,cc.color(12,25,37,235));this.preview=new cc.Node();root.addChild(this.preview);
        this.owner.action(root,NR_T('HỦY'),703,87,this.closePicker.bind(this),true,150);this.owner.action(root,NR_T('XÁC NHẬN'),920,87,function(){if(!this.selected){NumUnit.prompts(NR_T('Hãy chọn 1 ninja'));return;}var id=this.selected,owner=this.owner;this.closePicker();owner.requestRaid('RaidSelect',[id]);}.bind(this),true,190);
        this.updatePreview();
        this.drawHeroes();
    },
    drawHeroes:function(){
        this.scroll.removeAllChildren();var heroes=[];for(var i=0;i<gamePlayer.getHeros.length;i++){var h=new FightHeroConfig(gamePlayer.getHeros[i]);if(!this.filter||h.hero.type===this.filter){h.isChosen=h.id===this.selected;heroes.push(h);}}
        EmbattlePanel.prototype.onSortHero.call(this,heroes);var height=Math.max(310,Math.ceil(heroes.length/5)*151+12);this.scroll.setInnerContainerSize(cc.size(736,height));
        if(this.filterButtons)for(var b=0;b<this.filterButtons.length;b++)this.filterButtons[b].setColor(b===this.filter?cc.color(255,235,165):cc.color(175,185,195));
        for(var j=0;j<heroes.length;j++){
            var x=9+j%5*145,y=height-151-Math.floor(j/5)*151;
            var tile=this.owner.panel(this.scroll,x,y,136,140,heroes[j].isChosen?cc.color(61,60,34,245):cc.color(27,42,58,245));
            var item=new FightEmbattleHeroItem(heroes[j]);item.setAnchorPoint(cc.p(0,0));item.setScale(.8);item.setPosition(26,44);tile.addChild(item);
            var label=this.owner.txt(tile,heroes[j].hero.name||('Ninja '+heroes[j].id),68,22,15);if(label.width>126)label.setScale(126/label.width);
        }
        if(!heroes.length)this.owner.txt(this.scroll,NR_T('Chưa có ninja ở vị trí này'),368,155,19);
    },
    updatePreview:function(){this.preview.removeAllChildren();var h=null;for(var i=0;i<gamePlayer.getHeros.length;i++)if(gamePlayer.getHeros[i].id===this.selected)h=gamePlayer.getHeros[i];if(h)this.owner.portrait(this.preview,h.id,h.quality.quality,96,88,56);this.owner.txt(this.preview,this.selected?NR_T('ĐÃ CHỌN · ')+this.owner.heroName(this.selected):NR_T('CHƯA CHỌN NINJA'),338,102,19,cc.color(255,221,144));this.owner.txt(this.preview,NR_T('Chỉ áp dụng cho Raid · Không đổi đội hình đi ải'),338,73,13);},
    closePicker:function(){this.owner._picker=null;this.removeFromParent(true);},
    onExit:function(){if(this.owner&&this.owner._picker===this)this.owner._picker=null;EventDispatcher.shared().removeListenerByDelgate(this);this._super();}
});

/* ===== Solo hai đội + Raid đánh thật: nút cạnh RAID BOSS, chọn tướng, chỉnh build, đánh cục bộ ===== */
var SoloUI = {
    // đường dẫn ảnh chân dung của tướng (chuỗi plist '#head_x.jpg')
    portraitRes: function(id, quality) {
        var res = null;
        try { res = Hero.getIconByHeroIdNQuality(id, quality || 1); } catch (e) { res = null; }
        if (!res) { var h = Config.hero[id]; res = h ? '#head_' + h.icon + '.jpg' : null; }
        if (res && String(res).charAt(0) !== '#') res = '#head_' + res + '.jpg';
        return res;
    },
    // nút bấm được bằng ảnh plist, vừa size x size
    button: function(parent, res, x, y, size, cb, target) {
        var b = null;
        try { b = NumUnit.initButtonUI(res, res, cb, target); } catch (e) { b = null; }
        if (!b) return null;
        var w = b.getContentSize().width || size;
        b.setScale(size / w);
        b.setPosition(x, y);
        parent.addChild(b);
        return b;
    },
    // nút chữ nhật bấm được (dùng cho từng dòng danh sách)
    rowButton: function(parent, x, y, w, h, cb, target) {
        var b = null;
        try { b = NumUnit.initButtonUI(UiRes.button_middle_up, UiRes.button_middle_down, cb, target); } catch (e) { b = null; }
        if (!b) return null;
        var s = b.getContentSize();
        b.setScaleX(w / (s.width || w));
        b.setScaleY(h / (s.height || h));
        b.setPosition(x, y);
        parent.addChild(b);
        return b;
    },
    // nhân vật đứng thật (bộ xương động), nạp bất đồng bộ; owner dùng _standToken để bỏ qua kết quả cũ
    stand: function(owner, parent, heroId, x, y, scale, flip, z) {
        var obj = null, list = gamePlayer.getHeros || [];
        for (var i = 0; i < list.length; i++) if (list[i].id === heroId) obj = list[i];
        if (!obj) return;
        var icon;
        try { icon = Hero.getHeroAwakenIconId(obj); } catch (e) { return; }
        var token = owner._standToken;
        cc.loader.load(['res/character/skeleton_' + icon + '.json', 'res/character/texture_' + icon + '.json', 'res/character/texture_' + icon + '.png'], function() {
            if (owner._standToken !== token || !parent.getParent()) return;
            var node = DragonBonesNode.create('skeleton_' + icon, 'texture_' + icon, 'character_' + icon);
            if (!node) return;
            node.setPosition(x, y);
            node.setScale(scale);
            if (flip) node.setScaleX(-scale);
            parent.addChild(node, z || 1);
            node.gotoAndPlay('wait');
            juggler.add(node);
            owner._stands.push(node);
        });
    },
    // chữ bỏ dấu để tìm tên không cần gõ dấu
    fold: function(s) {
        s = String(s || '').toLowerCase();
        try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, ''); } catch (e) { /* bỏ qua */ }
        return s;
    }
};

var SoloTeam = {
    view: null,
    open: function() {
        if (this.view) return;
        this.view = new SoloTeamView();
        cc.director.getRunningScene().addChild(this.view, 10000);
    }
};

// ---------------------------------------------------------------- màn chính của Solo
var SoloTeamView = BaseLayer.extend({
    // sân: x logic (1920 rộng) → px quanh giữa màn, y logic → px từ mép dưới sân
    FIELD: { sx: 0.82, sy: 0.4, by: 338, ss: 0.38 },
    ctor: function() {
        this._super();
        // bề rộng bảng theo màn hình: dùng hết chiều ngang, chừa lề cho tai thỏ
        var sc0 = cc.winSize.height / 650;
        this._W = Math.max(1080, Math.min(1500, Math.floor(cc.winSize.width / sc0 - 120)));
        this._teams = [{ name: NR_T('Đội 1'), heroes: [], slots: [], builds: {} }, { name: NR_T('Đội 2'), heroes: [], slots: [], builds: {} }];
        this._default = { s: {}, g: {}, t: {} };
        this._defaults = {};
        this._msg = NR_T('Đang tải…');
        this._pending = false;
        this._inputs = [];
        this._stands = [];
        this._cur = 0;          // đội đang nhận tướng từ bảng bên dưới
        this._tab = 'pool';     // 'pool' = chọn tướng, 'build' = chỉnh đồ
        this._sel = null;       // ô đang chọn { t, i }
        this._filter = 0;
        this._query = '';
        this._rawQuery = '';
        this._slotDef = SoloBuildView.prototype.SLOTS[0];
        this._drag = null;
        this.buildFrame();
        this.refresh();
        this.call('SoloInfo', [], function(d) {
            this._teams = d.teams;
            this.normalize();
            this._default = d.defaultBuild || this._default;
            this._defaults = d.defaults || {};
            for (var t = 0; t < 2; t++) { this._inputs[t].setString(this._teams[t].name); }
            this._msg = '';
            this.refresh();
        });
    },
    normalize: function() {
        for (var t = 0; t < 2; t++) {
            var team = this._teams[t];
            if (!team.slots || team.slots.length !== team.heroes.length) {
                team.slots = [];
                for (var k = 0; k < team.heroes.length; k++) team.slots.push(k);
            }
            if (!team.builds) team.builds = {};
        }
    },
    call: function(cmd, args, cb) {
        if (this._pending) return;
        this._pending = true;
        var self = this;
        var timer = function() {
            if (!self._pending) return;
            self._pending = false;
            EventDispatcher.shared().removeListenerByDelgate(self, cmd);
            self.setMsg(NR_T('Mất kết nối, thử lại'));
        };
        EventDispatcher.shared().addListener(cmd, function(c, packet) {
            EventDispatcher.shared().removeListenerByDelgate(self, cmd);
            self._pending = false;
            self.unschedule(timer);
            if (!packet || packet.error) {
                self.setMsg((packet && packet.error && packet.error.msg) || NR_T('Không thực hiện được'));
                return;
            }
            cb.call(self, packet.data);
        }, this);
        Netty.shared().sendPackage(cmd, args);
        this.scheduleOnce(timer, 20);
    },
    readNames: function() {
        for (var t = 0; t < 2; t++) {
            if (this._inputs[t]) { var s = this._inputs[t].getString(); if (s) this._teams[t].name = s; }
        }
    },
    // ---- khung cố định: nền, tiêu đề, tên đội, đội hình, chạm sân
    buildFrame: function() {
        var self = this;
        var root = this._root = new cc.LayerColor(cc.color(13, 20, 25, 252), this._W, 610);
        root.setIgnoreAnchorPointForPosition(false);
        root.setAnchorPoint(.5, .5);
        root.setPosition(cc.winSize.width / 2, cc.winSize.height / 2);
        root.setScale(Math.min(cc.winSize.width / (this._W + 40), cc.winSize.height / 650));
        this.addChild(root);
        var W = this._W;
        var bg = this.image(root, 'res/background/bg_1001.jpg', W / 2, 305, W, 610);
        if (bg) { bg.setScaleX(W / bg.width); bg.setScaleY(610 / bg.height); bg.setOpacity(70); }
        this.panel(root, 10, 566, W - 20, 38, cc.color(31, 39, 42, 235));
        this.txt(root, 'SOLO', 80, 585, 24, cc.color(255, 218, 142));
        this.panel(root, 10, 290, W - 20, 270, cc.color(15, 22, 28, 150));
        this.txt(root, 'VS', W / 2, 470, 44, cc.color(120, 120, 120));
        // nút đóng bằng chữ như các nút khác (nút X bằng ảnh có máy không hiện)
        this.action(root, NR_T('ĐÓNG'), W - 110, 585, function() { self.flush(true); self.removeFromParent(true); }, true, 150);
        this._msgLabel = this.txt(root, '', W / 2, 304, 13, cc.color(255, 221, 144));
        this._back = null;
        this._overlay = null;
        this._standLayer = null;
        this._standSig = '';
        this._top = null;
        this._bottom = null;
        this._side = null;
        this._ghost = null;
        // tên đội: tạo một lần để không mất chữ đang gõ
        for (var t = 0; t < 2; t++) (function(tt) {
            var edit = new cc.EditBox(cc.size(130, 34), new cc.Scale9Sprite(UiRes.button_blue_up));
            edit.setPosition(tt === 0 ? 88 : W - 88, 508);
            edit.setFontSize(18);
            edit.setMaxLength(16);
            edit.setPlaceHolder(NR_T('Tên đội'));
            edit.setString(self._teams[tt].name);
            root.addChild(edit, 4);
            self._inputs[tt] = edit;
        })(t);
        this.setupTouch();
    },
    setMsg: function(m) { this._msg = m; this.refreshTop(); },
    refresh: function() {
        this.refreshTop();
        this.refreshSide();
        this.refreshField();
        this.refreshBottom();
    },
    // thanh trên: nút bắt đầu + dòng nhắc
    refreshTop: function() {
        var self = this;
        if (this._top) this._top.removeFromParent(true);
        var top = this._top = new cc.Node();
        this._root.addChild(top, 6);
        var ready = this._teams[0].heroes.length > 0 && this._teams[1].heroes.length > 0;
        this.action(top, NR_T('BẮT ĐẦU SOLO'), this._W / 2, 585, function() { self.start(); }, ready && !this._pending, 250);
        this._msgLabel.setString(this._msg || (ready ? NR_T('Kéo tướng để đổi ô · Chạm tướng để chỉnh đồ · Chạm lần nữa để bỏ chọn') : NR_T('Mỗi đội cần ít nhất 1 tướng')));
    },
    // cột hai bên: nhãn đội, kiểu đội hình, số tướng
    refreshSide: function() {
        var self = this;
        if (this._side) this._side.removeFromParent(true);
        var side = this._side = new cc.Node();
        this._root.addChild(side, 4);
        var forms = [['f23', '2-3'], ['f32', '3-2'], ['f122', '1-2-2'], ['f212', '2-1-2']];
        for (var t = 0; t < 2; t++) (function(tt) {
            var cx = tt === 0 ? 88 : self._W - 88, team = self._teams[tt];
            self.txt(side, tt === 0 ? NR_T('ĐỘI 1') : NR_T('ĐỘI 2'), cx, 540, 18, tt === 0 ? cc.color(120, 190, 255) : cc.color(255, 140, 120));
            var cur = team.form || 'f23';
            for (var k = 0; k < 4; k++) (function(def, idx) {
                var b = self.action(side, def[1], cx - 33 + (idx % 2) * 66, 456 - Math.floor(idx / 2) * 52, function() { self.setForm(tt, def[0]); }, true, 62);
                if (b && def[0] === cur) b.setColor(cc.color(255, 225, 130));
            })(forms[k], k);
            self.txt(side, team.heroes.length + NR_T('/5 tướng'), cx, 362, 15);
        })(t);
    },
    // vị trí ô i của đội t trên sân
    slotPos: function(t, i) {
        var F = this.FIELD, sxw = F.sx * this._W / 1080, form = NR_FORMS[this._teams[t].form || 'f23'] || NR_FORMS.f23;
        var p = form[i] || form[form.length - 1];
        var lx = t === 0 ? p[0] : 1920 - p[0];
        return { x: this._W / 2 + (lx - 960) * sxw, y: F.by + p[1] * F.sy };
    },
    heroAt: function(t, i) {
        var team = this._teams[t];
        for (var k = 0; k < team.heroes.length; k++) if (team.slots[k] === i) return team.heroes[k];
        return 0;
    },
    firstEmpty: function(t) {
        for (var i = 0; i < 5; i++) if (!this.heroAt(t, i)) return i;
        return -1;
    },
    // sân gồm 3 lớp: khung ô (đổi khi chọn), nhân vật đứng (chỉ dựng lại khi đổi tướng/ô/đội hình), chân dung + tên
    refreshField: function() {
        var sig = JSON.stringify([this._teams[0].heroes, this._teams[0].slots, this._teams[0].form, this._teams[1].heroes, this._teams[1].slots, this._teams[1].form]);
        var slots = [];
        for (var t = 0; t < 2; t++) for (var i = 0; i < 5; i++) { var p = this.slotPos(t, i); slots.push({ t: t, i: i, x: p.x, y: p.y }); }
        slots.sort(function(a, b) { return b.y - a.y; });
        if (this._back) this._back.removeFromParent(true);
        if (this._overlay) this._overlay.removeFromParent(true);
        var back = this._back = new cc.Node();
        var over = this._overlay = new cc.Node();
        this._root.addChild(back, 1);
        this._root.addChild(over, 3);
        var rebuild = sig !== this._standSig;
        if (rebuild) {
            this.clearStands();
            if (this._standLayer) this._standLayer.removeFromParent(true);
            this._standLayer = new cc.Node();
            this._root.addChild(this._standLayer, 2);
            this._standSig = sig;
        }
        for (var q = 0; q < slots.length; q++) {
            var s = slots[q], id = this.heroAt(s.t, s.i);
            var selected = this._sel && this._sel.t === s.t && this._sel.i === s.i;
            var frame = this.image(back, UiRes.kuang_ninja, s.x, s.y - 4, 40, 40);
            if (frame) frame.setColor(selected ? cc.color(255, 225, 90) : (id ? cc.color(255, 255, 255) : cc.color(150, 160, 175)));
            if (id) {
                if (rebuild) SoloUI.stand(this, this._standLayer, id, s.x, s.y, this.FIELD.ss, s.t === 1, 1000 - Math.round(s.y));
                var nm = this.txt(over, this.heroName(id) + (this.isCustom(this._teams[s.t], id) ? ' ★' : ''), s.x, s.y - 22, 12, selected ? cc.color(255, 225, 90) : cc.color(240, 226, 195));
                if (nm.width > 100) nm.setScale(100 / nm.width);
            } else if (selected) {
                this.txt(over, '+', s.x, s.y - 4, 26, cc.color(255, 225, 90));
            }
        }
    },
    isCustom: function(team, id) {
        var b = (team.builds || {})[id];
        if (!b) return false;
        for (var k in { s: 1, g: 1, t: 1 }) for (var p in (b[k] || {})) return true;
        return false;
    },
    // ---- chạm và kéo thả trên sân
    hitSlot: function(p) {
        var best = null, bd = 56 * 56;
        for (var t = 0; t < 2; t++) for (var i = 0; i < 5; i++) {
            var s = this.slotPos(t, i), dx = p.x - s.x, dy = p.y - (s.y + 14);
            var d = dx * dx + dy * dy * 1.4;
            if (d < bd) { bd = d; best = { t: t, i: i }; }
        }
        return best;
    },
    setupTouch: function() {
        var self = this;
        var listener = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches: true,
            onTouchBegan: function(touch) {
                if (self._pending || self._drag) return false;
                var p = self._root.convertToNodeSpace(touch.getLocation());
                if (p.y < 292 || p.y > 562 || p.x < 150 || p.x > self._W - 150) return false;
                var s = self.hitSlot(p);
                if (!s) return false;
                self._drag = { t: s.t, i: s.i, start: p, moved: false, hero: self.heroAt(s.t, s.i) };
                return true;
            },
            onTouchMoved: function(touch) {
                var d = self._drag;
                if (!d) return;
                var p = self._root.convertToNodeSpace(touch.getLocation());
                if (!d.moved && d.hero && Math.abs(p.x - d.start.x) + Math.abs(p.y - d.start.y) > 14) { d.moved = true; self.startGhost(d.hero, p); }
                if (d.moved && self._ghost) self._ghost.setPosition(p.x, p.y + 30);
            },
            onTouchEnded: function(touch) {
                var d = self._drag;
                self._drag = null;
                self.clearGhost();
                if (!d) return;
                var p = self._root.convertToNodeSpace(touch.getLocation());
                if (d.moved) self.dropOn(d, p); else self.tapSlot(d.t, d.i);
            },
            onTouchCancelled: function() { self._drag = null; self.clearGhost(); }
        });
        cc.eventManager.addListener(listener, this._root);
    },
    startGhost: function(id, p) {
        this.clearGhost();
        var res = SoloUI.portraitRes(id, 1);
        var g = res ? this.image(this._root, res, p.x, p.y + 30, 54, 54) : null;
        if (g) { g.setLocalZOrder(3000); g.setOpacity(200); }
        this._ghost = g;
    },
    clearGhost: function() {
        if (this._ghost) { this._ghost.removeFromParent(true); this._ghost = null; }
    },
    // thả: chỉ trong cùng đội. Ô có tướng thì đổi chỗ, ô trống thì chuyển sang
    dropOn: function(d, p) {
        var to = this.hitSlot(p);
        if (!to || to.t !== d.t || to.i === d.i) return;
        var team = this._teams[d.t], a = team.slots.indexOf(d.i), b = team.slots.indexOf(to.i);
        if (a < 0) return;
        team.slots[a] = to.i;
        if (b >= 0) team.slots[b] = d.i;
        this._sel = { t: d.t, i: to.i };
        this.changed();
    },
    // chạm: lần đầu chọn (mở chỉnh đồ), chạm lần nữa vào tướng đang chọn thì bỏ chọn khỏi đội
    tapSlot: function(t, i) {
        var id = this.heroAt(t, i), same = this._sel && this._sel.t === t && this._sel.i === i;
        this._cur = t;
        if (id && same) { this.removeAt(t, i); this._sel = { t: t, i: i }; this._tab = 'pool'; this.changed(); return; }
        this._sel = { t: t, i: i };
        this._tab = id ? 'build' : 'pool';
        this.refreshField();
        this.refreshBottom();
    },
    removeAt: function(t, i) {
        var team = this._teams[t], k = team.slots.indexOf(i);
        if (k < 0) return;
        team.heroes.splice(k, 1);
        team.slots.splice(k, 1);
    },
    // thêm tướng từ bảng: vào ô đang chọn nếu trống, không thì ô trống đầu tiên
    togglePool: function(id) {
        var t = this._cur, team = this._teams[t], k = team.heroes.indexOf(id);
        if (k >= 0) {
            if (this._sel && this._sel.t === t && this._sel.i === team.slots[k]) this._sel = null;
            this.removeAt(t, team.slots[k]);
        } else {
            var at = (this._sel && this._sel.t === t && !this.heroAt(t, this._sel.i)) ? this._sel.i : this.firstEmpty(t);
            if (at < 0) { NumUnit.prompts(NR_T('Mỗi đội tối đa 5 tướng')); return; }
            team.heroes.push(id);
            team.slots.push(at);
            if (!team.builds[id]) team.builds[id] = { s: {}, g: {}, t: {} };
            this._sel = null;
        }
        this.changed(true);
    },
    changed: function(keepBottom) {
        this.queueSave();
        this.refreshTop();
        this.refreshSide();
        this.refreshField();
        this.refreshBottom(keepBottom);
    },
    setForm: function(t, f) {
        this._teams[t].form = f;
        this.queueSave();
        this.refreshSide();
        this.refreshField();
    },
    // ---- lưu lặng lẽ: gộp thay đổi liên tiếp, bắt đầu trận thì lưu chắc chắn
    queueSave: function() {
        var self = this;
        this._dirty = true;
        if (this._saveFn) this.unschedule(this._saveFn);
        this._saveFn = function() { self.flush(); };
        this.scheduleOnce(this._saveFn, 0.8);
    },
    flush: function(force) {
        if (!this._dirty) return;
        if (this._pending && !force) { this.queueSave(); return; }
        this._dirty = false;
        this.readNames();
        Netty.shared().sendPackage('SoloSave', [JSON.stringify({ teams: this._teams })]);
    },
    start: function() {
        this._dirty = false;
        this.readNames();
        this.call('SoloSave', [JSON.stringify({ teams: this._teams })], function(d) {
            this._teams = d.teams;
            this.call('SoloFight', [], function(r) {
                SoloTeam.view = null;
                this.removeFromParent(true);
                NR_LocalBattle(r);
            });
        });
    },
    // giữ vị trí cuộn khi vẽ lại danh sách
    scrollY: function(sc) {
        try { return sc.getInnerContainer().getPositionY(); } catch (e) { return null; }
    },
    restoreY: function(sc, y, innerH, viewH) {
        if (y == null) return;
        try { sc.getInnerContainer().setPositionY(Math.max(viewH - innerH, Math.min(0, y))); } catch (e) { /* bỏ qua */ }
    },
    // ---- vùng dưới: hai nhóm tab (đội nhận tướng / chọn tướng - chỉnh đồ)
    refreshBottom: function(keepScroll) {
        var self = this, yScroll = null;
        if (keepScroll && this._grid) yScroll = this.scrollY(this._grid);
        if (this._bottom) this._bottom.removeFromParent(true);
        var b = this._bottom = new cc.Node();
        this._root.addChild(b, 3);
        this._grid = null;
        this._optScroll = null;
        this.panel(b, 10, 10, this._W - 20, 238, cc.color(12, 22, 33, 235));
        for (var t = 0; t < 2; t++) (function(tt) {
            var bt = self.action(b, (tt === 0 ? NR_T('ĐỘI 1') : NR_T('ĐỘI 2')) + ' · ' + self._teams[tt].heroes.length + '/5', 120 + tt * 215, 266, function() { self._cur = tt; if (self._sel && self._sel.t !== tt) self._sel = null; self.refreshField(); self.refreshBottom(); }, true, 200);
            if (bt) bt.setColor(self._cur === tt ? (tt === 0 ? cc.color(140, 200, 255) : cc.color(255, 160, 140)) : cc.color(130, 138, 146));
        })(t);
        var modes = [['pool', NR_T('CHỌN TƯỚNG')], ['build', NR_T('CHỈNH ĐỒ')]];
        for (var m = 0; m < 2; m++) (function(def, idx) {
            var bt = self.action(b, def[1], self._W - 320 + idx * 215, 266, function() { self._tab = def[0]; self.refreshBottom(); }, true, 200);
            if (bt) bt.setColor(self._tab === def[0] ? cc.color(255, 235, 165) : cc.color(150, 158, 166));
        })(modes[m], m);
        if (this._tab === 'build') this.drawBuild(b); else this.drawPool(b, yScroll);
    },
    drawPool: function(b, yScroll) {
        var self = this;
        this._filterBtns = [];
        var labels = [NR_T('Tất cả'), NR_T('Hàng trước'), NR_T('Hàng giữa'), NR_T('Hàng sau')];
        for (var i = 0; i < 4; i++) (function(index) {
            var bt = self.action(b, labels[index], 105 + index * 150, 216, function() { self._filter = index; self.drawGrid(b); }, true, 140);
            self._filterBtns.push(bt);
        })(i);
        var find = new cc.EditBox(cc.size(300, 40), new cc.Scale9Sprite(UiRes.button_blue_up));
        find.setPosition(this._W - 200, 216);
        find.setFontSize(20);
        find.setMaxLength(20);
        find.setPlaceHolder(NR_T('Tìm tên tướng'));
        find.setString(this._rawQuery);
        find.setDelegate({
            editBoxTextChanged: function(box, text) { self._rawQuery = text; self._query = SoloUI.fold(text); self.drawGrid(b); },
            editBoxReturn: function(box) { self._rawQuery = box.getString(); self._query = SoloUI.fold(self._rawQuery); self.drawGrid(b); }
        });
        b.addChild(find);
        this.drawGrid(b, yScroll);
    },
    drawGrid: function(b, yScroll) {
        var self = this;
        if (!yScroll && this._grid) yScroll = null;
        if (this._grid) this._grid.removeFromParent(true);
        var sc = this._grid = ccui.ScrollView.create();
        sc.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sc.setTouchEnabled(true);
        sc.setSize(cc.size(this._W - 40, 170));
        sc.setPosition(20, 18);
        sc.setClippingEnabled(true);
        b.addChild(sc);
        var heroes = [];
        for (var i = 0; i < gamePlayer.getHeros.length; i++) {
            var h = new FightHeroConfig(gamePlayer.getHeros[i]);
            var okType = !this._filter || h.hero.type === this._filter;
            var okName = !this._query || SoloUI.fold(h.hero.name).indexOf(this._query) >= 0;
            if (okType && okName) heroes.push(h);
        }
        EmbattlePanel.prototype.onSortHero.call(this, heroes);
        var cols = Math.floor((this._W - 40) / 104), cw = 104, ch = 92, rows = Math.ceil(heroes.length / cols), height = Math.max(170, rows * ch + 6);
        sc.setInnerContainerSize(cc.size(this._W - 40, height));
        if (this._filterBtns) for (var f = 0; f < this._filterBtns.length; f++) if (this._filterBtns[f]) this._filterBtns[f].setColor(f === this._filter ? cc.color(255, 235, 165) : cc.color(175, 185, 195));
        var team = this._teams[this._cur], other = this._teams[1 - this._cur];
        for (var j = 0; j < heroes.length; j++) (function(hc, idx) {
            var id = hc.id, x = 4 + (idx % cols) * cw, y = height - ch - Math.floor(idx / cols) * ch;
            var inCur = team.heroes.indexOf(id) >= 0, inOther = other.heroes.indexOf(id) >= 0;
            var tile = self.panel(sc, x, y, 98, 86, inCur ? cc.color(75, 72, 36, 245) : cc.color(27, 42, 58, 245));
            var res = SoloUI.portraitRes(id, 1);
            var btn = res ? SoloUI.button(tile, res, 49, 52, 54, function() { self.togglePool(id); }, self) : null;
            if (!btn) self.portrait(tile, id, 1, 49, 52, 54);
            self.image(tile, '#head_quality_1.png', 49, 52, 60, 60);
            var nm = self.txt(tile, hc.hero.name || ('Ninja ' + id), 49, 11, 12);
            if (nm.width > 92) nm.setScale(92 / nm.width);
            if (inCur) self.txt(tile, '✔', 84, 76, 15, cc.color(130, 255, 160));
            else if (inOther) self.txt(tile, (self._cur === 0 ? '2' : '1'), 84, 76, 13, self._cur === 0 ? cc.color(255, 150, 130) : cc.color(130, 195, 255));
        })(heroes[j], j);
        if (!heroes.length) this.txt(sc, NR_T('Không có tướng khớp'), 520, 85, 18);
        this.restoreY(sc, yScroll, height, 170);
    },
    // ---- chỉnh bí kíp / ngọc / nhẫn cụ của tướng đang chọn ngay trên màn này
    buildOf: function(t, id) {
        var team = this._teams[t];
        if (!team.builds[id]) team.builds[id] = { s: {}, g: {}, t: {} };
        var bd = team.builds[id];
        for (var k in { s: 1, g: 1, t: 1 }) if (!bd[k]) bd[k] = {};
        return bd;
    },
    // đồ mặc định của tướng = đồ tướng đang đeo trong tài khoản
    defOf: function(id) { return this._defaults[id] || { s: {}, g: {}, t: {} }; },
    current: function(bd, slot, hid) {
        var id = bd[slot.k][slot.p] || (this.defOf(hid)[slot.k] || {})[slot.p];
        return id ? SoloBuildView.prototype.lookup.call(null, slot.k, id) : null;
    },
    drawBuild: function(b) {
        var self = this, sel = this._sel, id = sel ? this.heroAt(sel.t, sel.i) : 0;
        if (!id) {
            this.txt(b, NR_T('Chạm một tướng trên sân để chỉnh bí kíp, ngọc, nhẫn cụ'), this._W / 2, 120, 18, cc.color(200, 205, 210));
            return;
        }
        var bd = this.buildOf(sel.t, id), SL = SoloBuildView.prototype.SLOTS;
        var slotDef = this._slotDef;
        this.portrait(b, id, 1, 52, 214, 40);
        this.txt(b, this.heroName(id) + ' · ' + (sel.t === 0 ? NR_T('Đội 1') : NR_T('Đội 2')), 250, 214, 18, cc.color(255, 221, 144));
        this.action(b, NR_T('ĐẶT LẠI MẶC ĐỊNH'), this._W - 150, 214, function() {
            var team = self._teams[sel.t];
            team.builds[id] = { s: {}, g: {}, t: {} };
            self.queueSave();
            self.refreshField();
            self.refreshBottom();
        }, true, 260);
        // danh sách ô
        var sl = ccui.ScrollView.create();
        sl.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sl.setTouchEnabled(true);
        sl.setSize(cc.size(300, 168));
        sl.setPosition(20, 18);
        sl.setClippingEnabled(true);
        b.addChild(sl);
        var rowH = 46, h = Math.max(168, SL.length * rowH + 4);
        sl.setInnerContainerSize(cc.size(300, h));
        var yKeep = this._slotScrollY;
        for (var i = 0; i < SL.length; i++) (function(slot) {
            var idx = SL.indexOf(slot), y = h - rowH / 2 - 2 - idx * rowH;
            var btn = SoloUI.rowButton(sl, 150, y, 292, rowH - 4, function() { self._slotScrollY = self.scrollY(sl); self._slotDef = slot; self.refreshBottom(); }, self);
            if (btn) btn.setColor(slot === slotDef ? cc.color(255, 235, 165) : cc.color(150, 160, 170));
            var cur = self.current(bd, slot, id);
            if (cur) {
                self.image(sl, '#equip_' + cur.img_id + '.jpg', 30, y, 32, 32);
                self.image(sl, '#item_frame_' + cur.quality + '.png', 30, y, 37, 37);
            }
            self.txt(sl, slot.n + (bd[slot.k][slot.p] ? ' ★' : ''), 150, y + 8, 14, slot === slotDef ? cc.color(255, 221, 144) : cc.color(240, 226, 195));
            var t2 = self.txt(sl, cur ? cur.name : NR_T('(trống)'), 150, y - 10, 11, cc.color(170, 185, 200));
            if (t2.width > 160) t2.setScale(160 / t2.width);
        })(SL[i]);
        this.restoreY(sl, yKeep, h, 168);
        // lựa chọn cho ô đang chọn
        var opts = SoloBuildView.prototype.options.call(null, slotDef);
        this.txt(b, slotDef.n + ' · ' + opts.length + NR_T(' lựa chọn'), 335 + (this._W - 360) / 2, 190, 15, cc.color(255, 221, 144));
        var sr = this._optScroll = ccui.ScrollView.create();
        sr.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sr.setTouchEnabled(true);
        sr.setSize(cc.size(this._W - 360, 160));
        sr.setPosition(335, 18);
        sr.setClippingEnabled(true);
        b.addChild(sr);
        var cols = Math.floor((this._W - 360) / 80), cw = 80, chh = 82, rows = Math.ceil(opts.length / cols), ih = Math.max(160, rows * chh + 4);
        sr.setInnerContainerSize(cc.size(this._W - 360, ih));
        var curId = bd[slotDef.k][slotDef.p] || (this.defOf(id)[slotDef.k] || {})[slotDef.p];
        var defId = (this.defOf(id)[slotDef.k] || {})[slotDef.p];
        for (var j = 0; j < opts.length; j++) (function(e, n) {
            var x = 40 + (n % cols) * cw, y = ih - chh / 2 - 2 - Math.floor(n / cols) * chh;
            var res = '#equip_' + e.img_id + '.jpg';
            var bt = SoloUI.button(sr, res, x, y + 8, 46, function() {
                var yy = self.scrollY(sr);
                if (e.id === defId) delete bd[slotDef.k][slotDef.p]; else bd[slotDef.k][slotDef.p] = e.id;
                self.queueSave();
                self._optY = yy;
                self.refreshField();
                self.refreshBottom();
            }, self);
            if (!bt) self.image(sr, res, x, y + 8, 46, 46);
            self.image(sr, '#item_frame_' + e.quality + '.png', x, y + 8, 52, 52);
            if (e.id === curId) self.txt(sr, '✔', x + 20, y + 28, 16, cc.color(130, 255, 160));
            var nm = self.txt(sr, e.name, x, y - 26, 10);
            if (nm.width > 76) nm.setScale(76 / nm.width);
        })(opts[j], j);
        this.restoreY(sr, this._optY, ih, 160);
        this._optY = null;
    },
    clearStands: function() {
        for (var i = 0; i < (this._stands || []).length; i++) { try { juggler.remove(this._stands[i]); } catch (e) { /* bỏ qua */ } }
        this._stands = [];
        this._standToken = {};
    },
    onExit: function() {
        this.clearStands();
        this.flush(true);
        if (SoloTeam.view === this) SoloTeam.view = null;
        this.unscheduleAllCallbacks();
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    }
});
SoloTeamView.prototype.txt = RaidTeamView.prototype.txt;
SoloTeamView.prototype.panel = RaidTeamView.prototype.panel;
SoloTeamView.prototype.image = RaidTeamView.prototype.image;
SoloTeamView.prototype.action = RaidTeamView.prototype.action;
SoloTeamView.prototype.portrait = RaidTeamView.prototype.portrait;
SoloTeamView.prototype.heroName = RaidTeamView.prototype.heroName;

// ---------------------------------------------------------------- chọn nhiều tướng
// owner cần: panel/txt/action/image/portrait/heroName, setHeroes(teamIndex, ids). title: tiêu đề tuỳ chọn
var SoloHeroPicker = BaseLayer.extend({
    ctor: function(owner, teamIndex, selected, title) {
        this._super();
        this.owner = owner;
        this.teamIndex = teamIndex;
        this.selected = selected || [];
        this.title = title || (NR_T('CHỌN TƯỚNG CHO ') + (teamIndex === 0 ? NR_T('ĐỘI 1') : NR_T('ĐỘI 2')));
        this.filter = 0;
        this.query = '';
        this.renderPicker();
        EventDispatcher.shared().addListener(EventConst.chooseHero, function(cmd, data) {
            if (!data || !data[0]) return;
            this.toggle(data[0].id);
        }, this);
    },
    toggle: function(id) {
        var at = this.selected.indexOf(id);
        if (at >= 0) this.selected.splice(at, 1);
        else if (this.selected.length < 5) this.selected.push(id);
        else { NumUnit.prompts(NR_T('Mỗi đội tối đa 5 tướng')); return; }
        this.drawHeroes();
        this.updatePreview();
    },
    renderPicker: function() {
        var o = this.owner, self = this;
        var root = this.root = new cc.LayerColor(cc.color(12, 17, 23, 253), 1080, 610);
        root.setIgnoreAnchorPointForPosition(false);
        root.setAnchorPoint(.5, .5);
        root.setPosition(cc.winSize.width / 2, cc.winSize.height / 2);
        root.setScale(Math.min(cc.winSize.width / 1120, cc.winSize.height / 650));
        this.addChild(root);
        o.panel(root, 45, 501, 990, 68, cc.color(17, 30, 44, 220));
        o.txt(root, this.title, 330, 542, 26, cc.color(255, 221, 144));
        o.txt(root, NR_T('Chạm tướng để chọn · chạm ảnh ở hàng dưới để bỏ chọn · tối đa 5'), 330, 517, 15);
        // ô tìm theo tên
        var find = this.find = new cc.EditBox(cc.size(300, 46), new cc.Scale9Sprite(UiRes.button_blue_up));
        find.setPosition(860, 535);
        find.setFontSize(22);
        find.setMaxLength(20);
        find.setPlaceHolder(NR_T('Tìm tên tướng'));
        find.setDelegate({
            editBoxTextChanged: function(box, text) { self.query = SoloUI.fold(text); self.drawHeroes(); },
            editBoxReturn: function(box) { self.query = SoloUI.fold(box.getString()); self.drawHeroes(); }
        });
        root.addChild(find);
        o.panel(root, 45, 151, 760, 334, cc.color(10, 22, 36, 220));
        o.panel(root, 821, 151, 214, 334, cc.color(16, 30, 45, 235));
        o.txt(root, NR_T('VỊ TRÍ NINJA'), 928, 461, 18, cc.color(255, 221, 144));
        this.filterButtons = [];
        var labels = [NR_T('Tất cả'), NR_T('Hàng trước'), NR_T('Hàng giữa'), NR_T('Hàng sau')];
        for (var i = 0; i < 4; i++) (function(index) {
            self.filterButtons.push(o.action(root, labels[index], 928, 413 - index * 65, function() { self.filter = index; self.drawHeroes(); }, true, 174));
        })(i);
        this.scroll = ccui.ScrollView.create();
        this.scroll.setDirection(ccui.ScrollView.DIR_VERTICAL);
        this.scroll.setTouchEnabled(true);
        this.scroll.setSize(cc.size(736, 310));
        this.scroll.setPosition(57, 163);
        this.scroll.setClippingEnabled(true);
        root.addChild(this.scroll);
        o.panel(root, 45, 42, 990, 92, cc.color(12, 25, 37, 235));
        this.preview = new cc.Node();
        root.addChild(this.preview);
        o.action(root, NR_T('HỦY'), 703, 87, function() { self.closePicker(); }, true, 150);
        o.action(root, NR_T('XÁC NHẬN'), 920, 87, function() {
            var ids = self.selected.slice(0), owner = self.owner, t = self.teamIndex;
            self.closePicker();
            owner.setHeroes(t, ids);
        }, true, 190);
        this.updatePreview();
        this.drawHeroes();
    },
    drawHeroes: function() {
        this.scroll.removeAllChildren();
        var heroes = [];
        for (var i = 0; i < gamePlayer.getHeros.length; i++) {
            var h = new FightHeroConfig(gamePlayer.getHeros[i]);
            var okType = !this.filter || h.hero.type === this.filter;
            var okName = !this.query || SoloUI.fold(h.hero.name).indexOf(this.query) >= 0;
            if (okType && okName) { h.isChosen = this.selected.indexOf(h.id) >= 0; heroes.push(h); }
        }
        EmbattlePanel.prototype.onSortHero.call(this, heroes);
        var height = Math.max(310, Math.ceil(heroes.length / 5) * 151 + 12);
        this.scroll.setInnerContainerSize(cc.size(736, height));
        if (this.filterButtons) for (var b = 0; b < this.filterButtons.length; b++) this.filterButtons[b].setColor(b === this.filter ? cc.color(255, 235, 165) : cc.color(175, 185, 195));
        for (var j = 0; j < heroes.length; j++) {
            var x = 9 + j % 5 * 145, y = height - 151 - Math.floor(j / 5) * 151;
            var tile = this.owner.panel(this.scroll, x, y, 136, 140, heroes[j].isChosen ? cc.color(61, 60, 34, 245) : cc.color(27, 42, 58, 245));
            var item = new FightEmbattleHeroItem(heroes[j]);
            item.setAnchorPoint(cc.p(0, 0));
            item.setScale(.8);
            item.setPosition(26, 44);
            tile.addChild(item);
            var label = this.owner.txt(tile, heroes[j].hero.name || ('Ninja ' + heroes[j].id), 68, 22, 15);
            if (label.width > 126) label.setScale(126 / label.width);
        }
        if (!heroes.length) this.owner.txt(this.scroll, NR_T('Không có tướng khớp'), 368, 155, 19);
    },
    // hàng dưới: ảnh các tướng đã chọn, chạm để bỏ chọn
    updatePreview: function() {
        this.preview.removeAllChildren();
        var self = this;
        this.owner.txt(this.preview, NR_T('ĐÃ CHỌN ') + this.selected.length + '/5', 130, 102, 19, cc.color(255, 221, 144));
        this.owner.txt(this.preview, this.selected.length ? NR_T('Chạm ảnh để bỏ chọn') : NR_T('Chưa chọn tướng'), 130, 70, 13);
        for (var k = 0; k < this.selected.length; k++) {
            var id = this.selected[k], x = 270 + k * 76, y = 92;
            var res = SoloUI.portraitRes(id, 1);
            var btn = res ? SoloUI.button(this.preview, res, x, y, 52, (function(heroId) { return function() { self.toggle(heroId); }; })(id), this) : null;
            if (!btn) this.owner.portrait(this.preview, id, 1, x, y, 52);
            this.owner.image(this.preview, '#head_quality_1.png', x, y, 58, 58);
            this.owner.txt(this.preview, '✕', x + 22, y + 22, 14, cc.color(255, 120, 100));
            var nm = this.owner.txt(this.preview, this.owner.heroName(id), x, y - 36, 11);
            if (nm.width > 70) nm.setScale(70 / nm.width);
        }
    },
    closePicker: function() { this.owner._picker = null; this.removeFromParent(true); },
    onExit: function() {
        if (this.owner && this.owner._picker === this) this.owner._picker = null;
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    }
});

// ---------------------------------------------------------------- chỉnh build một tướng
var SoloBuildView = BaseLayer.extend({
    SLOTS: [
        { k: 's', p: 1, n: NR_T('Bí kíp 1') }, { k: 's', p: 2, n: NR_T('Bí kíp 2') }, { k: 's', p: 3, n: NR_T('Bí kíp 3') },
        { k: 's', p: 4, n: NR_T('Bí kíp 4') }, { k: 's', p: 5, n: NR_T('Bí kíp 5') }, { k: 's', p: 6, n: NR_T('Bí kíp 6') },
        { k: 'g', p: 1, n: NR_T('Ngọc 1') }, { k: 'g', p: 2, n: NR_T('Ngọc 2') }, { k: 'g', p: 3, n: NR_T('Ngọc 3') },
        { k: 't', p: 1, n: NR_T('Nhẫn cụ 1') }, { k: 't', p: 2, n: NR_T('Nhẫn cụ 2') }, { k: 't', p: 3, n: NR_T('Nhẫn cụ 3') }, { k: 't', p: 5, n: NR_T('Nhẫn cụ 4') }
    ],
    ctor: function(owner, teamIndex, heroId) {
        this._super();
        this.owner = owner;
        this.teamIndex = teamIndex;
        this.heroId = heroId;
        var src = (owner._teams[teamIndex].builds || {})[heroId] || {};
        this.build = { s: {}, g: {}, t: {} };
        for (var k in this.build) for (var p in (src[k] || {})) this.build[k][p] = src[k][p];
        this.slot = this.SLOTS[0];
        this.render();
    },
    // đồ đang gắn ở ô: ghi đè hoặc mặc định
    current: function(slot) {
        var id = this.build[slot.k][slot.p] || (this.owner.defOf(this.heroId)[slot.k] || {})[slot.p];
        return id ? this.lookup(slot.k, id) : null;
    },
    lookup: function(kind, id) { return kind === 't' ? Config.ninja_tool[id] : Config.equip[id]; },
    options: function(slot) {
        var out = [], id, e;
        if (slot.k === 't') {
            for (id in Config.ninja_tool) { e = Config.ninja_tool[id]; if (e && e.type === slot.p) out.push(e); }
            out.sort(function(a, b) { return (b.quality - a.quality) || ((b.level || 0) - (a.level || 0)) || (b.id - a.id); });
        } else {
            for (id in Config.equip) {
                e = Config.equip[id];
                if (!e) continue;
                if (slot.k === 's') {
                    if (e.type !== 2 || (e.id >= 30104 && e.id <= 30107)) continue;
                    if (String(e.skill_pos).split('/').indexOf(String(slot.p)) < 0) continue;
                } else if (e.type !== 3 || String(e.skill_pos) !== String(slot.p)) continue;
                out.push(e);
            }
            out.sort(function(a, b) { return (b.quality - a.quality) || (b.id - a.id); });
        }
        return out;
    },
    render: function() {
        var o = this.owner, self = this;
        if (this._root) this._root.removeFromParent(true);
        var root = this._root = new cc.LayerColor(cc.color(12, 17, 23, 253), 1080, 610);
        root.setIgnoreAnchorPointForPosition(false);
        root.setAnchorPoint(.5, .5);
        root.setPosition(cc.winSize.width / 2, cc.winSize.height / 2);
        root.setScale(Math.min(cc.winSize.width / 1120, cc.winSize.height / 650));
        this.addChild(root);
        o.panel(root, 45, 501, 990, 68, cc.color(17, 30, 44, 220));
        o.portrait(root, this.heroId, 1, 95, 535, 52);
        o.txt(root, 'BUILD · ' + o.heroName(this.heroId) + ' · ' + (this.teamIndex === 0 ? NR_T('ĐỘI 1') : NR_T('ĐỘI 2')), 540, 542, 26, cc.color(255, 221, 144));
        o.txt(root, NR_T('Chọn ô bên trái, rồi chọn đồ bên phải. Bí kíp luôn ở cấp tối đa'), 540, 517, 15);
        o.panel(root, 45, 151, 330, 334, cc.color(10, 22, 36, 220));
        o.panel(root, 385, 151, 650, 334, cc.color(16, 30, 45, 235));
        // danh sách ô
        var sl = ccui.ScrollView.create();
        sl.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sl.setTouchEnabled(true);
        sl.setSize(cc.size(310, 314));
        sl.setPosition(55, 161);
        sl.setClippingEnabled(true);
        root.addChild(sl);
        var rowH = 58, h = Math.max(314, this.SLOTS.length * rowH + 6);
        sl.setInnerContainerSize(cc.size(310, h));
        for (var i = 0; i < this.SLOTS.length; i++) (function(slot, idx) {
            var y = h - rowH / 2 - 3 - idx * rowH;
            var btn = SoloUI.rowButton(sl, 155, y, 300, rowH - 6, function() { self.slot = slot; self.render(); }, self);
            if (btn) btn.setColor(slot === self.slot ? cc.color(255, 235, 165) : cc.color(150, 160, 170));
            var cur = self.current(slot);
            if (cur) {
                o.image(sl, '#equip_' + cur.img_id + '.jpg', 36, y, 40, 40);
                o.image(sl, '#item_frame_' + cur.quality + '.png', 36, y, 46, 46);
            }
            o.txt(sl, slot.n + (self.build[slot.k][slot.p] ? ' ★' : ''), 190, y + 10, 15, slot === self.slot ? cc.color(255, 221, 144) : cc.color(240, 226, 195));
            var t2 = o.txt(sl, cur ? cur.name : NR_T('(trống)'), 190, y - 11, 12, cc.color(170, 185, 200));
            if (t2.width > 190) t2.setScale(190 / t2.width);
        })(this.SLOTS[i], i);
        // danh sách lựa chọn cho ô đang chọn
        var opts = this.options(this.slot);
        o.txt(root, this.slot.n + ' · ' + opts.length + NR_T(' lựa chọn'), 710, 463, 18, cc.color(255, 221, 144));
        var sr = ccui.ScrollView.create();
        sr.setDirection(ccui.ScrollView.DIR_VERTICAL);
        sr.setTouchEnabled(true);
        sr.setSize(cc.size(630, 292));
        sr.setPosition(395, 161);
        sr.setClippingEnabled(true);
        root.addChild(sr);
        var cols = 6, cellW = 104, cellH = 104, rows = Math.ceil(opts.length / cols), ih = Math.max(292, rows * cellH + 6);
        sr.setInnerContainerSize(cc.size(630, ih));
        var curId = this.build[this.slot.k][this.slot.p] || (o.defOf(this.heroId)[this.slot.k] || {})[this.slot.p];
        for (var j = 0; j < opts.length; j++) (function(e, idx) {
            var x = 52 + (idx % cols) * cellW, y = ih - cellH / 2 - 3 - Math.floor(idx / cols) * cellH;
            var res = '#equip_' + e.img_id + '.jpg';
            var b = SoloUI.button(sr, res, x, y + 8, 56, function() { self.pick(e.id); }, self);
            if (!b) o.image(sr, res, x, y + 8, 56, 56);
            o.image(sr, '#item_frame_' + e.quality + '.png', x, y + 8, 62, 62);
            if (e.id === curId) o.txt(sr, '✔', x + 24, y + 30, 18, cc.color(130, 255, 160));
            var nm = o.txt(sr, e.name, x, y - 32, 11);
            if (nm.width > 96) nm.setScale(96 / nm.width);
        })(opts[j], j);
        o.panel(root, 45, 42, 990, 92, cc.color(12, 25, 37, 235));
        o.action(root, NR_T('ĐẶT LẠI MẶC ĐỊNH'), 300, 87, function() { self.build = { s: {}, g: {}, t: {} }; self.render(); }, true, 300);
        o.action(root, NR_T('HỦY'), 703, 87, function() { self.close(); }, true, 150);
        o.action(root, 'XONG', 920, 87, function() { var b = self.build, ow = self.owner, t = self.teamIndex, id = self.heroId; self.close(); ow.setBuild(t, id, b); }, true, 190);
    },
    pick: function(equipId) {
        var def = (this.owner.defOf(this.heroId)[this.slot.k] || {})[this.slot.p];
        if (equipId === def) delete this.build[this.slot.k][this.slot.p];
        else this.build[this.slot.k][this.slot.p] = equipId;
        this.render();
    },
    close: function() { this.owner._build = null; this.removeFromParent(true); },
    onExit: function() {
        if (this.owner && this.owner._build === this) this.owner._build = null;
        this._super();
    }
});

// ---------------------------------------------------------------- Raid đánh thật
var RaidSolo = {
    view: null,
    open: function() {
        if (this.view) return;
        this.view = new RaidSoloView();
        cc.director.getRunningScene().addChild(this.view, 10000);
    }
};
var RaidSoloView = BaseLayer.extend({
    ctor: function() {
        this._super();
        this._team = [];
        this._bosses = [{ id: 17000, name: NR_T('Raid Thường') }, { id: 17001, name: 'Raid Tinh Anh' }, { id: 17000, name: NR_T('Raid Huyền Thoại') }];
        this._boss = 0;
        this._form = 'f23';
        this._candy = 0;
        this._msg = NR_T('Đang tải…');
        this._pending = false;
        this._picker = null;
        this.render();
        this.call('RaidSoloInfo', [], function(d) { this._team = d.team; this._form = d.form || 'f23'; this._candy = d.candy; this._bosses = d.bosses; this._msg = ''; this.render(); });
    },
    render: function() {
        if (this._root) this._root.removeFromParent(true);
        var self = this;
        var root = this._root = new cc.LayerColor(cc.color(13, 20, 25, 252), 1080, 610);
        root.setIgnoreAnchorPointForPosition(false);
        root.setAnchorPoint(.5, .5);
        root.setPosition(cc.winSize.width / 2, cc.winSize.height / 2);
        root.setScale(Math.min(cc.winSize.width / 1120, cc.winSize.height / 650));
        this.addChild(root);
        var bg = this.image(root, 'res/background/bg_1001.jpg', 540, 305, 1080, 610);
        if (bg) { bg.setScaleX(1080 / bg.width); bg.setScaleY(610 / bg.height); bg.setOpacity(70); }
        this.panel(root, 16, 16, 1048, 578, cc.color(15, 22, 28, 135));
        this.panel(root, 20, 520, 1040, 70, cc.color(31, 39, 42, 230));
        this.txt(root, NR_T('RAID BOSS · ĐÁNH THẬT'), 540, 565, 29, cc.color(255, 218, 142));
        this.txt(root, NR_T('Chọn tối đa 5 tướng từ bể tướng của bạn làm đồng đội · Thắng nhận 20 kẹo + vàng'), 540, 535, 15);
        (function(o) { o.action(root, NR_T('ĐÓNG'), 960, 560, function() { o.removeFromParent(true); }, true, 150); })(this);
        this.panel(root, 42, 150, 330, 350, cc.color(22, 34, 52, 245));
        this.panel(root, 388, 150, 650, 350, cc.color(26, 30, 38, 245));
        var b = this._bosses[this._boss];
        this.txt(root, 'BOSS', 207, 472, 20, cc.color(255, 140, 120));
        this.portrait(root, b.id, 1, 207, 380, 130);
        this.txt(root, b.name, 207, 292, 22, cc.color(255, 215, 130));
        this.action(root, '‹', 120, 230, function() { this._boss = (this._boss + this._bosses.length - 1) % this._bosses.length; this.render(); }, true, 70);
        this.action(root, '›', 294, 230, function() { this._boss = (this._boss + 1) % this._bosses.length; this.render(); }, true, 70);
        this.txt(root, NR_T('Kẹo đã có: ') + this._candy, 207, 180, 17, cc.color(255, 213, 105));
        this.txt(root, NR_T('ĐỘI CỦA BẠN (') + this._team.length + '/5)', 713, 472, 20, cc.color(120, 190, 255));
        for (var i = 0; i < 5; i++) {
            var sx = 468 + i * 116, sy = 360, id = this._team[i];
            if (id) {
                this.portrait(root, id, 1, sx, sy, 88);
                var nm = this.txt(root, this.heroName(id), sx, sy - 58, 13);
                if (nm.width > 104) nm.setScale(104 / nm.width);
            } else {
                this.image(root, UiRes.kuang_ninja, sx, sy, 88, 88);
                this.txt(root, '+', sx, sy, 34, cc.color(109, 122, 124));
            }
        }
        var rforms = [['f23', '2-3'], ['f32', '3-2'], ['f122', '1-2-2'], ['f212', '2-1-2']];
        for (var fk = 0; fk < rforms.length; fk++) (function(def, idx) {
            var fb = self.action(root, def[1], 480 + idx * 112, 258, function() { self._form = def[0]; self.saveTeam(); }, !self._pending, 100);
            if (fb && def[0] === self._form) fb.setColor(cc.color(255, 225, 130));
        })(rforms[fk], fk);
        this.action(root, this._team.length ? NR_T('ĐỔI ĐỘI HÌNH') : NR_T('CHỌN TƯỚNG'), 713, 190, function() { self.openPicker(); }, !this._pending, 260);
        this.action(root, NR_T('ĐÁNH BOSS'), 540, 90, function() { self.fight(); }, this._team.length > 0 && !this._pending, 300);
        this.txt(root, this._msg || NR_T('Trận chạy bằng engine thật, có hoạt cảnh. Phải hạ boss trong 90 giây mới thắng'), 540, 42, 15, cc.color(255, 190, 120));
    },
    call: SoloTeamView.prototype.call,
    setMsg: function(m) { this._msg = m; this.render(); },
    openPicker: function() {
        if (this._picker || this._pending) return;
        Loading.addPlist(res_map);
        this._picker = new SoloHeroPicker(this, 0, this._team.slice(0), NR_T('CHỌN ĐỘI HÌNH RAID'));
        this.addChild(this._picker, 200);
    },
    setHeroes: function(t, ids) {
        this._team = ids;
        this.saveTeam();
    },
    saveTeam: function() {
        this.call('RaidSoloSave', [JSON.stringify({ ids: this._team, form: this._form })], function(d) { this._team = d.team; this._form = d.form || this._form; this._msg = ''; this.render(); });
    },
    fight: function() {
        this.call('RaidSoloFight', [this._boss], function(d) {
            RaidSolo.view = null;
            this.removeFromParent(true);
            // NR: server đánh bằng engine trận và chốt thưởng ngay; client phát video trận đó
            if (d.fight_data && typeof NR_PlayReplay === "function") NR_PlayReplay(d.fight_data, d);
            else NR_LocalBattle(d);
        });
    },
    onExit: function() {
        if (RaidSolo.view === this) RaidSolo.view = null;
        this.unscheduleAllCallbacks();
        EventDispatcher.shared().removeListenerByDelgate(this);
        this._super();
    }
});
RaidSoloView.prototype.txt = RaidTeamView.prototype.txt;
RaidSoloView.prototype.panel = RaidTeamView.prototype.panel;
RaidSoloView.prototype.image = RaidTeamView.prototype.image;
RaidSoloView.prototype.action = RaidTeamView.prototype.action;
RaidSoloView.prototype.portrait = RaidTeamView.prototype.portrait;
RaidSoloView.prototype.heroName = RaidTeamView.prototype.heroName;

// nút SOLO cạnh RAID BOSS (khiên hai nửa xanh đỏ, tia chớp, chữ VS)
(function() {
    function dot(node, color, r) {
        var d = cc.DrawNode.create();
        d.drawDot(cc.p(50, 54), r, color);
        node.addChild(d);
    }
    function soloSprite(pressed) {
        var sprite = cc.Sprite.create();
        sprite.setContentSize(cc.size(100, 100));
        dot(sprite, cc.color(255, 214, 110), 47);
        dot(sprite, cc.color(120, 76, 20), 43);
        var half = cc.DrawNode.create();
        var n = 24, left = [], right = [];
        for (var i = 0; i <= n; i++) {
            var a = Math.PI / 2 + Math.PI * i / n;
            left.push(cc.p(50 + 39 * Math.cos(a) + 5, 54 + 39 * Math.sin(a)));
            var b = -Math.PI / 2 + Math.PI * i / n;
            right.push(cc.p(50 + 39 * Math.cos(b) - 5, 54 + 39 * Math.sin(b)));
        }
        try {
            half.drawPoly(left, cc.color(52, 120, 220), 0, cc.color(0, 0, 0, 0));
            half.drawPoly(right, cc.color(220, 62, 52), 0, cc.color(0, 0, 0, 0));
        } catch (e) {
            half.drawDot(cc.p(36, 54), 22, cc.color(52, 120, 220));
            half.drawDot(cc.p(64, 54), 22, cc.color(220, 62, 52));
        }
        sprite.addChild(half);
        var bolt = cc.DrawNode.create();
        try { bolt.drawPoly([cc.p(54, 96), cc.p(40, 58), cc.p(50, 58), cc.p(42, 14), cc.p(64, 56), cc.p(53, 56), cc.p(60, 96)], cc.color(255, 244, 190), 0, cc.color(0, 0, 0, 0)); } catch (e2) { /* bỏ qua */ }
        sprite.addChild(bolt);
        var vs = new cc.LabelTTF('VS', 'Arial', 34);
        vs.setPosition(50, 54);
        vs.setColor(cc.color(255, 255, 255));
        vs.enableStroke(cc.color(60, 20, 10), 4);
        sprite.addChild(vs);
        var label = new cc.LabelTTF('SOLO', 'Arial', 19);
        label.setPosition(50, -8);
        label.setColor(cc.color(255, 224, 142));
        label.enableStroke(cc.color(45, 22, 10), 2);
        sprite.addChild(label);
        if (pressed) sprite.setColor(cc.color(190, 190, 190));
        return sprite;
    }
    SoloTeam.makeItem = function(layer) {
        var item = new cc.MenuItemSprite(soloSprite(false), soloSprite(true), function() { SoloTeam.open(); }, layer);
        var size = item.getContentSize();
        item.setScale(72 / Math.max(size.width, size.height));
        return item;
    };
})();
