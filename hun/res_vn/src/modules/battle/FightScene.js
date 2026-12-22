// NR_PATCH
/**
 * Created by YanNX on 2014/5/13.
 */

/*
战斗场景层*/


// var testBattleData =  {
//     "agroup":[
//         {"heroId":10320,"heroQuality":10,"hp":58445,"maxhp":58445,"level":113,"physicDmg":3401,"physicDef":1464,"mp":0,"magicDmg":2870,"magicDef":1681,"physicCirt":0.15,"magicCirt":0.06,"skill_1":80,"skill_2":80,"skill_3":60,"skill_4":40,"skill_5":0,"has_awake":0,"isMonster":0,"isBoss":0,"secret_1_id":54001,"secret_1_lv":1,"secret_2_id":54006,"secret_2_lv":1,"secret_3_id":54001,"secret_3_lv":1,"secret_4_id":54008,"secret_4_lv":1,"secret_5_id":54006,"secret_5_lv":1,"secret_6_id":53003,"secret_6_lv":1},
//         {"heroId":10110,"heroQuality":10,"hp":33959,"maxhp":33959,"level":100,"physicDmg":2740,"physicDef":659,"mp":0,"magicDmg":1897,"magicDef":788,"physicCirt":0.2,"magicCirt":0.1,"skill_1":80,"skill_2":80,"skill_3":60,"skill_4":40,"skill_5":0,"has_awake":0,"isMonster":0,"isBoss":0,"secret_1_id":54008,"secret_1_lv":1,"secret_2_id":54004,"secret_2_lv":1,"secret_3_id":54004,"secret_3_lv":1,"secret_4_id":54005,"secret_4_lv":1,"secret_5_id":54005,"secret_5_lv":1,"secret_6_id":53002,"secret_6_lv":1},
//         {"heroId":10570,"heroQuality":9,"hp":33688,"maxhp":33688,"level":100,"physicDmg":2097,"physicDef":683,"mp":0,"magicDmg":2254,"magicDef":800,"physicCirt":0.18,"magicCirt":0.18,"skill_1":1,"skill_2":1,"skill_3":1,"skill_4":1,"skill_5":0,"has_awake":0,"isMonster":0,"isBoss":0,"secret_1_id":52008,"secret_1_lv":1,"secret_2_id":52004,"secret_2_lv":1,"secret_3_id":52003,"secret_3_lv":1,"secret_4_id":52008,"secret_4_lv":1,"secret_5_id":52003,"secret_5_lv":1,"secret_6_id":53002,"secret_6_lv":1},
//         {"heroId":10380,"heroQuality":9,"hp":30208,"maxhp":30208,"level":100,"physicDmg":2391,"physicDef":578,"mp":0,"magicDmg":2157,"magicDef":695,"physicCirt":0.15,"magicCirt":0.15,"skill_1":80,"skill_2":80,"skill_3":60,"skill_4":40,"skill_5":0,"has_awake":0,"isMonster":0,"isBoss":0,"secret_1_id":52008,"secret_1_lv":1,"secret_2_id":52006,"secret_2_lv":1,"secret_3_id":52003,"secret_3_lv":1,"secret_4_id":52005,"secret_4_lv":1,"secret_5_id":52003,"secret_5_lv":1,"secret_6_id":0,"secret_6_lv":0},
//         {"heroId":10120,"heroQuality":10,"hp":28301,"maxhp":28301,"level":100,"physicDmg":2416,"physicDef":733,"mp":0,"magicDmg":3264,"magicDef":869,"physicCirt":0.1,"magicCirt":0.21,"skill_1":80,"skill_2":80,"skill_3":60,"skill_4":40,"skill_5":0,"has_awake":0,"isMonster":0,"isBoss":0,"secret_1_id":54008,"secret_1_lv":1,"secret_2_id":54004,"secret_2_lv":1,"secret_3_id":54004,"secret_3_lv":1,"secret_4_id":54005,"secret_4_lv":1,"secret_5_id":52005,"secret_5_lv":1,"secret_6_id":53003,"secret_6_lv":10}
//     ],
//     "chapter_id":85099,
//     "difficulty":10,
//     "fight_type":2,
//     "para":"{\"skillCastList\":[{\"timepoint\":13216,\"unit_id\":4},{\"timepoint\":16464,\"unit_id\":5},{\"timepoint\":20176,\"unit_id\":1},{\"timepoint\":24784,\"unit_id\":4},{\"timepoint\":26320,\"unit_id\":2},{\"timepoint\":48496,\"unit_id\":4},{\"timepoint\":59744,\"unit_id\":5},{\"timepoint\":62784,\"unit_id\":3}],\"WINSIZE\":{\"width\":1139,\"height\":640},\"BATTLE_POSITION\":{\"x\":-390.5,\"y\":250}}",
//     "seed":490317446,
//     "wave":1
// }

var FightLayer = cc.Layer.extend({

    //layers
    _bgLayer: null,
    _characterLayer: null,
    _animationLayer: null,
    _animationDownLayer: null,
    _hudLayer: null,
    _topLayer: null,
    background: null,
    greyMask: null,
    fightHudPanel: null,

    //当前关卡
    curbattleLevel: 0,

    //战斗模型列表
    bmList: [],

    //锁定操作
    lock: false,

    firstplay: false,

    //data
    _animationsArr: null, //特效数据

    _time: null,   // 每一小层战斗时间
    //    _time_string
    _time_lable: null,

    goldget: 0,
    boxget: 0,
    _coin: null,       // 获得金币
    _box: null,        // 获得宝箱数
    _floorTxt: null,     //关卡标签
    _floorTxt2: null,    // 关卡标签2

    goBtn: null,//正在等待点击下一关

    _waitingGo: false,
    _movingNext: false,
    _canauto: false,

    //引导层
    _guideLayer: null,
    _guideBg: null,      // 引导背景

    _btn_auto: null,

    _intv: null,

    seed: null,

    _btn_speed: null,

    initWith: function(backgroundlist, battleModelList, lock, canauto, firstplay, seed) {
        var bRet = false;
        if (this.init())
        {
            this._canauto = canauto;
            this.lock = lock;
            this.firstplay = firstplay;
            this._animationsArr = [];

            Loading.addPlist(res_fight);

            this.bglist = backgroundlist;
            this.bmList = battleModelList;

            this.seed = seed;

            //背景层
            this._bgLayer = cc.Layer.create();
            this.changeBackground(this.bglist[this.getCurBattleLvl()]);
            this.addChild(this._bgLayer, -8);

            this.greyMask = cc.Sprite.create();
            this.greyMask.setTextureRect(cc.rect(0, 0, cc.winSize.width, cc.winSize.height));
            this.greyMask.setColor(cc.color(0, 0, 0, 180));
            this.greyMask.setOpacity(180);
            this.greyMask.setAnchorPoint(cc.p(0, 0));
            //            this.greyMask.setPosition(350, -250);
            this.addChild(this.greyMask, -7);
            this.greyMask.setVisible(false);

            //底层特效层
            this._animationDownLayer = cc.Layer.create();
            this._animationDownLayer.setPosition(-(battleMap.width - WINSIZE.width) / 2, 250);
            this._animationDownLayer.setAnchorPoint(cc.p(0, 0));
            this.addChild(this._animationDownLayer, -6);

            //初始化角色层
            this.initCharacterLayer();
            //特效层
            this._animationLayer = cc.Layer.create();
            this._animationLayer.setPosition(-(battleMap.width - WINSIZE.width) / 2, 250);
            this._animationLayer.setAnchorPoint(cc.p(0, 0));
            this.addChild(this._animationLayer, -4);

            this.initHudLayer();
            this.initTopLayer();

            EventDispatcher.shared().addListener(BattleEvent.BATTLELOGENDEVENT, this.onBattleEnd, this);
            EventDispatcher.shared().addListener(EventConst.moneyDroped, this.onMoneyDrop, this);
            EventDispatcher.shared().addListener(EventConst.itemDroped, this.onItemDrop, this);
            EventDispatcher.shared().addListener(EventConst.itemBoxAddOne, this.onBoxAddOne, this);
            EventDispatcher.shared().addListener(BattleEvent.BATTLELOGQUIT, this.quitScene, this);
            this.schedule(this.render);
            this.onDataReady();
            if (this.bmList && this.bmList[0] && this.bmList[0].nrForm) NR_battleInit(this);


            if (BattleManager.shared().battleModle.chapterid >= 50011 && BattleManager.shared().battleModle.chapterid <= 50018 && !bGuideReleaseSkill && GameGuideStep < 12 && (!gamePlayer.level || gamePlayer.level <= 1))
            {
                var onTouch = cc.EventListener.create({
                    event: cc.EventListener.TOUCH_ONE_BY_ONE,
                    swallowTouches: false,
                    onTouchBegan: function() {
                        return true;
                    },
                    onTouchEnded: function() {
                        EventDispatcher.shared().dispatchEvent(EventConst.battleGuideGesture);
                    }
                });
                cc.eventManager.addListener(onTouch, this);
            }

            //观察战斗系统
            if (isInGuildMode)
            {
                var guide = new NewbieGuideLayer();
                this._guideLayer = guide;
                this.addChild(guide);
            }

            bRet = true;
        }

        return bRet;
    },

    quitScene: function(key) {

    },

    render: function(dt) {
        if (this._guideLayer)
        {
            this._guideLayer.guideProcess(this.fightHudPanel.getAvatar());
        }
        var nrSteps = [function() { juggler.update(dt); }, function() { skillJuggler.update(dt); }, function() { BattleManager.shared().update(dt); }, function() { this._characterLayer.updateZOrder(dt); }];
        for (var nrI = 0; nrI < nrSteps.length; nrI++) {
            try { nrSteps[nrI].call(this); } catch (nrE) {
                try { NR_reportError('render' + nrI, nrE); } catch (nrE3) { /* bỏ qua */ }
                if (!this._nrRenderErr) { this._nrRenderErr = true; try { NumUnit.prompts(NR_T('Lỗi hiển thị: ') + String(nrE && nrE.message || nrE).slice(0, 80)); } catch (nrE2) { /* bỏ qua */ } }
            }
        }
    },

    onPauseDialog: function() {
        BattleManager.shared().pauseProcess();
        this.pause();
        this.unschedule(this.render);
        this.unschedule(this.onCountdown);
        this.unschedule(this.moveCharacterToNext);
    },

    changeBackground: function(res) {
        if (isInGuildMode)
        {
            this._guideBg = DragonBonesNode.create("skeleton_fight_scene", "texture_fight_scene", "effect_fight_scene");
            if (this._guideBg)
            {
                this._guideBg.setPosition(WINSIZE.width / 2, WINSIZE.height / 2);
                this._bgLayer.addChild(this._guideBg);
                this._guideBg.gotoAndPlay("effect");
                departJuggler.add(this._guideBg);
            }
        }
        else
        {
            if (this.background)
            {
                this.background.removeFromParent();
                this.background = null;
            }
            this.background = cc.Sprite.create(res);
            var scale = 1;
            if (WINSIZE.height > this.background.height)
            {
                scale = WINSIZE.height / this.background.height;
                this.background.scale = scale;
            }
            if (WINSIZE.width > this.background.width)
            {
                scale = WINSIZE.width / this.background.width;
                this.background.scaleX = scale;
            }

            if (this.getCurBattleLvl() == 1)    // 第二层地图　反
                this.background.scaleX *= -1;
            this.background.x = WINSIZE.width / 2;
            this.background.y = WINSIZE.height / 2;
            this._bgLayer.addChild(this.background);
        }
    },

    /**
     * 增加特效到特效层
     */
    addAnimation: function(effect, zorder) {
        if (zorder)
        {
            this._animationDownLayer.addChild(effect);
        } else
        {
            this._animationLayer.addChild(effect);
        }
        this._animationsArr.push(effect);
    },

    /**
     * 删除特效
     * @param effect
     */
    removeAnimation: function(effect) {
        var index = this._animationsArr.indexOf(effect);
        if (index >= 0)
        {
            this._animationsArr.splice(index, 1);
            juggler.remove(effect);
            juggler.removeTweens(effect);
            skillJuggler.remove(effect);
            skillJuggler.removeTweens(effect);
            effect.removeFromParent();
        }
    },

    /**
     * 清除所有特效
     */
    clearAnimations: function() {
        while (this._animationsArr.length > 0)
        {
            this.removeAnimation(this._animationsArr[0]);
        }
    },

    /**
     * 创建添加角色
     * @param character
     */
    addCharacter: function(character) {
        this._characterLayer.addCharacter(character);
    },

    /**
     *  初始化Hud面板层
     */
    initHudLayer: function() {
        this._hudLayer = cc.Layer.create();
        this._hudLayer.retain();
        this.addChild(this._hudLayer, -4);

        var fightHudPanel = FightHudPanel.create();
        fightHudPanel.x = WINSIZE.width / 2 - fightHudPanel.width / 2;
        fightHudPanel.y = WINSIZE.height / 2 - fightHudPanel.height / 2 - 200;

        this.fightHudPanel = fightHudPanel;
        this._hudLayer.addChild(fightHudPanel);
        this._hudLayer.release();
    },

    /**
     * 初始化战斗场景上部图层
    */
    initTopLayer: function() {
        this._topLayer = cc.Layer.create();
        this.addChild(this._topLayer, -3);

        // 暂停
        var btn = new cc.MenuItemImage(UiFightRes.icon_pause_up, UiFightRes.icon_pause_down, this.onPause, this);
        btn.setPosition(btn.width / 2 + 20, WINSIZE.height - btn.height / 2 - 10);
        var menu = cc.Menu.create(btn);
        menu.setPosition(0, 0);
        this._topLayer.addChild(menu, 2);
        if (isInGuildMode)
        {
            menu.setVisible(false);
        }

        // 倒计时
        var time_bg = NumUnit.initImage(210, btn.y, UiFightRes.board_time, this._topLayer);
        NumUnit.initImage(time_bg.x + 70, time_bg.y, UiFightRes.icon_time, this._topLayer, 1);
        this._time = BATTLELASTTIME;
        this._time_lable = NumUnit.initLabelBMF(time_bg.x, time_bg.y, this._topLayer, 38, "", font.font_white_fnt);
        this._time_lable.setLocalZOrder(2);
        this.onCountdown();
        this.schedule(this.onCountdown, .5);

        // 金币
        var gold_bg = NumUnit.initImage(WINSIZE.width - 280, btn.y, UiFightRes.board_money, this._topLayer);
        var coinImg = NumUnit.initImage(gold_bg.x + 40, gold_bg.y, UiRes.icon_gold, this._topLayer, 2);
        this._coin = NumUnit.initLabelBMF(gold_bg.x - 25, gold_bg.y, this._topLayer, 36, "", font.font_white_fnt);
        this._coin.setString(0);
        this._coin.setLocalZOrder(2);


        // 宝箱
        var box_bg = NumUnit.initImage(gold_bg.x + 180, gold_bg.y, UiFightRes.board_money, this._topLayer);
        var boxImg = NumUnit.initImage(box_bg.x + 40, box_bg.y, UiFightRes.icon_goldbox, this._topLayer, 2);
        this._box = NumUnit.initLabelBMF(box_bg.x - 25, box_bg.y, this._topLayer, 36, "", font.font_white_fnt);
        this._box.setString(this.boxget);
        this._box.setLocalZOrder(2);


        // 关层
        this._floorTxt2 = NumUnit.initLabelBMF(340, this._time_lable.y, this._topLayer, 38, "/" + this.bmList.length, font.font_white_fnt, 0);
        this._floorTxt = NumUnit.initLabelBMF(340, this._time_lable.y, this._topLayer, 38, "", font.font_white_fnt, 1);
        this._floorTxt2.setLocalZOrder(2);
        this._floorTxt.setLocalZOrder(2);

        var nrAutoShow = this._canauto || MAINSCENE.currentViewStatus == MAINSCENE.TRAIN_VIEW ||
            MAINSCENE.currentViewStatus == MAINSCENE.TRIALS_VIEW || MAINSCENE.currentViewStatus == MAINSCENE.WORLD_VIEW
            || MAINSCENE.currentViewStatus == MAINSCENE.MISSION_VIEW || MAINSCENE.currentViewStatus == MAINSCENE.BEAST_VIEW
            || MAINSCENE.currentViewStatus == MAINSCENE.SCHOOL_VIEW || MAINSCENE.currentViewStatus == MAINSCENE.FIGHT_AREA_VIEW
            || MAINSCENE.currentViewStatus == MAINSCENE.NINJA_VIEW
            || (typeof NrTowerAuto !== "undefined" && NrTowerAuto.fightAuto()); // NR: Tháp Thất Lạc đang tự đánh lại -> cho Auto theo setting đã lưu
        // NR: áp dụng Auto đã lưu cho mọi trận (PvE/PvP). Trận khoá auto hoặc không cho auto -> TẮT auto trận này,
        // KHÔNG đụng vào setting đã lưu (tránh lỗi: đang tắt auto, vào trận khoá auto lại lưu auto=bật).
        BattleManager.shared().ai.autoFight(nrAutoShow && !this.lock && cc.sys.localStorage.getItem("nr_battle_auto") == "1");
        if (nrAutoShow)
        {
            // 自动战斗按钮
            var res = UiFightRes.button_autocombat_up;
            if (BattleManager.shared().ai.isAutoFightOpen())
            {
                res = UiFightRes.button_autocombat_down;
            }

            if (this.lock)
            {
                res = UiFightRes.button_autocombat_lock;
            }

            var btnauto = this._btn_auto = cc.Sprite.create(res);
            btnauto.setAnchorPoint(cc.p(0, 0));
            var xx = this.fightHudPanel.x + this.fightHudPanel.width - btnauto.width / 2 + (WINSIZE.width - this.fightHudPanel.width) / 4;
            btnauto.setPosition(cc.p(xx, 50));
            this._topLayer.addChild(btnauto);

            if (!this.lock)
            {
                var self = this;
                var onTouch = cc.EventListener.create({
                    event: cc.EventListener.TOUCH_ONE_BY_ONE,
                    swallowTouches: true, // 只会触发一个
                    onTouchBegan: function(touch, event) {
                        var target = event.getCurrentTarget();
                        var locationInNode = target.convertToNodeSpace(touch.getLocation());
                        var rect = cc.rect(0, 0, btnauto.width, btnauto.height);

                        if (cc.rectContainsPoint(rect, locationInNode))
                        {
                            return true;
                        }
                        return false;
                    },

                    onTouchEnded: function(touch, event) {
                        BattleManager.shared().ai.autoFight(!BattleManager.shared().ai.isAutoFightOpen());
                        cc.sys.localStorage.setItem("nr_battle_auto", BattleManager.shared().ai.isAutoFightOpen() ? "1" : "0"); // NR: nhớ Auto cho trận sau (chỉ trận cho bấm, không phải trận khoá)
                        if (BattleManager.shared().ai.isAutoFightOpen())
                        {
                            btnauto.setSpriteFrame("button_autocombat_down.png");
                        } else
                        {
                            btnauto.setSpriteFrame("button_autocombat_up.png");
                        }

                        self.gotoNextBattle();
                    }
                });
                cc.eventManager.addListener(onTouch, btnauto);
            }
        }

        // 初始化战斗加速按钮
        // 默认关闭
        if (typeof NrTowerAuto !== "undefined" && NrTowerAuto.fightAuto())
            NrTowerAuto.hud(this); // NR: "Tự đánh lại: lần N - bấm || để dừng"
        // NR: áp dụng tốc độ x3/x1 đã lưu cho mọi trận
        var speed = (cc.sys.localStorage.getItem("nr_battle_speed") == "3") ? 3 : 1;
        BattleManager.shared().setSpeed(speed);
        if (BattleManager.shared().getSpeed() > 1)
        {
            res = UiFightRes.speedup1
        } else {
            res = UiFightRes.speedup2
        }

        var btnspeed = this._btn_speed = cc.Sprite.create(res);
        btnspeed.setAnchorPoint(cc.p(0, 0));
        var xx = this.fightHudPanel.x + this.fightHudPanel.width - btnspeed.width / 2 + (WINSIZE.width - this.fightHudPanel.width) / 4;
        btnspeed.setPosition(cc.p(xx, 150));
        this._topLayer.addChild(btnspeed);

        var self = this;
        var onTouch = cc.EventListener.create({
            event: cc.EventListener.TOUCH_ONE_BY_ONE,
            swallowTouches: true, // 只会触发一个
            onTouchBegan: function(touch, event) {
                var target = event.getCurrentTarget();
                var locationInNode = target.convertToNodeSpace(touch.getLocation());
                var rect = cc.rect(0, 0, btnspeed.width, btnspeed.height);
                if (cc.rectContainsPoint(rect, locationInNode))
                {
                    return true;
                }

                return false;
            },

            onTouchEnded: function(touch, event) {
                if (BattleManager.shared().getSpeed() > 1)
                {
                    btnspeed.setSpriteFrame("speedup2.png");
                    BattleManager.shared().setSpeed(1);
                } else
                {
                    btnspeed.setSpriteFrame("speedup1.png");
                    BattleManager.shared().setSpeed(3);
                }
                cc.sys.localStorage.setItem("nr_battle_speed", BattleManager.shared().getSpeed()); // NR: nhớ tốc độ cho trận sau
            }
        });
        cc.eventManager.addListener(onTouch, btnspeed);
    },

    onCountdown: function() {
        if (!BattleManager.shared() || this._time < 0)
        {
            this.unschedule(this.onCountdown);
            return;
        }

        if (!BattleManager.shared().isBattleInRunning)
        {
            return;
        }

        if (BattleManager.shared()._battleBeginPoint == 0)
        {
            var m = Math.floor(this._time / 1000 / 60);
            var s = Math.floor(this._time / 1000) % 60;
            this._time_lable.setString(((m < 10) ? "0" : "") + (m + ":") + ((s < 10) ? "0" : "") + s.toString());
            return;
        }

        this._time = BATTLELASTTIME - BattleManager.shared().battleTime();
        if (BattleManager.shared().battleModle && BattleManager.shared().battleModle.nrDummy)
            this._time = BattleManager.shared().battleTime(); // NR: mộc nhân: đồng hồ đếm lên (không hết giờ)
        this._time = Math.max(this._time, 0);
        var m = Math.floor(this._time / 1000 / 60);
        var s = Math.floor(this._time / 1000) % 60;
        this._time_lable.setString(((m < 10) ? "0" : "") + (m + ":") + ((s < 10) ? "0" : "") + s.toString());
    },

    /**
     * 游戏暂停
     */
    onPause: function() {
        BattleManager.shared().pauseProcess();
        this.pause();
        this.unschedule(this.render);
        this.unschedule(this.onCountdown);
        this.unschedule(this.moveCharacterToNext);

        var exitPanel = ExitBattlePanel.create();
        this.addChild(exitPanel);
    },

    /**
     * 游戏继续
     */
    onResume: function() {
        if (BattleManager.shared() && BattleManager.shared().isBattleInRunning)
        {
            BattleManager.shared().resumeProcess();
        }
        this.resume();
        this.schedule(this.render);
        this.schedule(this.onCountdown, .5);
        if (this._movingNext)
        {
            this.schedule(this.moveCharacterToNext, .01);
        }
    },

    /**
     * 刪除角色
     * @param character
     */
    removeCharacter: function(character) {
        this._characterLayer.removeCharacter(character);
    },

    /**
    *  初始化角色人物层
    */
    initCharacterLayer: function() {
        this._characterLayer = CharacterLayer.create();
        this.addChild(this._characterLayer, -5);
    },

    cleanBattleView: function() {
        this._characterLayer.clear();
        this.clearAnimations();
    },

    onExit: function() {
        this._characterLayer.clear();
        cc.eventManager.removeListeners(this);
        EventDispatcher.shared().removeListenerByDelgate(this);
        if (this._btn_auto)
            cc.eventManager.removeListeners(this._btn_auto);
        if (this.goBtn)
            cc.eventManager.removeListeners(this.goBtn);

        SdkManager.instance().purgeMemory();
        this._super();
    },

    /**
     * 与服务器通讯战斗结果
     */
    communicateToSvr: function() {
        cc.director.getRunningScene().battleDone = true;

        var bm = this.bmList[this.getCurBattleLvl() - 1];

        //        var attackGroup = bm.attackGroup.concat();
        var attackGroup = [];
        for (var i in bm.attackGroup)
        {
            attackGroup.push(bm.attackGroup[i].clone());
        }

        var iswin = bm.result;
        if (!bm.signCode)
        {
            return;
        }

        var dieunit = 0;
        var atkgroup = bm.attackGroupBackup;
        for (var i = 0; i < atkgroup.length; i++)
        {
            var unit = atkgroup[i];
            if (unit.getHp() <= 0)
            {
                dieunit++;
            }
        }

        var star = 3 - dieunit;
        star = Math.max(star, 1);

        gamePlayer.isFighting = true;

        if (MAINSCENE.currentViewStatus == MAINSCENE.MISSION_VIEW)   // 忍者任务结算界面
        {
            EventDispatcher.shared().addListener(SVRCMD.AfterTaskFight, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, cmd);
                Loading.remove();
                gamePlayer.isFighting = false;
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    var str = LANSTR["error_" + errorcode];
                    if (errorcode == -1)
                        str = LANSTR.errorServer;
                    if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                        str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;
                    NumUnit.confirm(str, function() {
                        Loading.loadRes(res_main, function() {
                            cc.director.runScene(new MainScene());
                        });
                    }, false);
                    return;
                }
                if (!data.data)
                    return;
                juggler.delayCall(function() {
                    SoundManager.stopAllSound();

                    if (data.data.is_win)
                    {
                        var rewardView = new MissionRewardView(bm.task_id, data.data.items, 2);
                        this.addChild(rewardView);
                        SoundManager.playMusic(res.battlewinbgm, false);
                    } else
                    {
                        var fightEnd = new FightEndView(false);

                        fightEnd.setBm(bm);
                        fightEnd.setAttackGroup(attackGroup);
                        fightEnd.setStar(star);
                        fightEnd.setGold(data.data.gold);
                        fightEnd.setHeroExp(Config.chapter[bm.chapterid].hero_exp);
                        fightEnd.setDrop(null);
                        fightEnd.setCostSp(data.data.exp);
                        fightEnd.setGroup(bm.attackGroupBackup);
                        fightEnd.setChapterId(bm.chapterid);

                        fightEnd.refreshView(Cache.FAIl);
                        this.addChild(fightEnd);
                        SoundManager.playMusic(res.battlefailbgm, false);
                    }
                }, data.data.is_win ? 5 : 3, this);
            }, this);

            Loading.add();
            Netty.shared().sendPackage(SVRCMD.AfterTaskFight, [bm.signCode, iswin, this.nrFightPara()]);
        }
        else if (MAINSCENE.currentViewStatus == MAINSCENE.SCHOOL_VIEW)       // 忍者学院结算界面
        {
            if (!iswin)
            {
                juggler.delayCall(function() {
                    SoundManager.stopAllSound();
                    var fightEnd = new FightEndView(false);
                    fightEnd.setBm(bm);
                    fightEnd.setAttackGroup(attackGroup);
                    fightEnd.setHeroExp(Config.chapter[bm.chapterid].hero_exp);
                    fightEnd.setDrop(null);
                    fightEnd.setGroup(bm.attackGroupBackup);
                    fightEnd.setChapterId(bm.chapterid);
                    fightEnd.refreshView(Cache.FAIl);
                    this.addChild(fightEnd);
                    SoundManager.playMusic(res.battlefailbgm, false);
                }, 3.0, this);
                return;
            }
            EventDispatcher.shared().addListener(SVRCMD.AfterSchoolFight, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, cmd);
                Loading.remove();
                gamePlayer.isFighting = false;
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    var str = LANSTR["error_" + errorcode];
                    if (errorcode == -1)
                        str = LANSTR.errorServer;
                    if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                        str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;
                    NumUnit.confirm(str, function() {
                        Loading.loadRes(res_main, function() {
                            cc.director.runScene(new MainScene());
                        });
                    }, false);
                    return;
                }
                if (!data.data)
                    return;
                if (data.data.isWin === 0)  // NR: server chạy lại trận ra thua
                {
                    juggler.delayCall(function() {
                        SoundManager.stopAllSound();
                        var failView = new FightEndView(false);
                        failView.setBm(bm);
                        failView.setAttackGroup(attackGroup);
                        failView.setHeroExp(Config.chapter[bm.chapterid].hero_exp);
                        failView.setDrop(null);
                        failView.setGroup(bm.attackGroupBackup);
                        failView.setChapterId(bm.chapterid);
                        failView.refreshView(Cache.FAIl);
                        this.addChild(failView);
                        SoundManager.playMusic(res.battlefailbgm, false);
                    }, 3.0, this);
                    return;
                }
                juggler.delayCall(function() {
                    SoundManager.stopAllSound();
                    var rewardView = new SchoolRewardView(data.data, bm.index, 2);
                    this.addChild(rewardView);
                    SoundManager.playMusic(res.battlewinbgm, false);
                }, 5.0, this);
            }, this);

            Loading.add();
            Netty.shared().sendPackage(SVRCMD.AfterSchoolFight, [bm.signCode, iswin, this.nrFightPara()]);
        }
        else if (MAINSCENE.currentViewStatus == MAINSCENE.LOSTTOWER_VIEW)        // 失落之塔结算界面
        {
            if (!iswin)
            {
                juggler.delayCall(function() {
                    SoundManager.stopAllSound();
                    var fightEnd = new FightEndView(false);
                    fightEnd.setBm(bm);
                    fightEnd.setAttackGroup(attackGroup);
                    fightEnd.setHeroExp(0);
                    fightEnd.setDrop(null);
                    fightEnd.setGroup(bm.attackGroupBackup);
                    fightEnd.setChapterId(null);
                    fightEnd.refreshView(Cache.FAIl);
                    this.addChild(fightEnd);
                    SoundManager.playMusic(res.battlefailbgm, false);
                    if (typeof NrTowerAuto !== "undefined")
                        NrTowerAuto.onResult(this, fightEnd, false); // NR: tự đánh lại -> tự đóng để đánh tiếp
                }, 3.0, this);
                return;
            }

            var attackGroupBackup = bm.attackGroupBackup;
            if (bm.attackGroupBackup == null || bm.attackGroupBackup.length == 0)
            {
                attackGroupBackup = bm.attackGroup;
            }

            var hero_obj = {};  // 自己英雄数据
            for (var i in attackGroupBackup)
            {
                hero_obj[attackGroupBackup[i].hero.id] = {
                    id: attackGroupBackup[i].hero.id,
                    hp: attackGroupBackup[i].getHp(),
                    power: attackGroupBackup[i].getPower()
                }
            }

            EventDispatcher.shared().addListener(SVRCMD.AfterTowerFight, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, cmd);
                Loading.remove();
                gamePlayer.isFighting = false;
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    if (typeof NrTowerAuto !== "undefined")
                        NrTowerAuto.stop(); // NR: lỗi -> dừng tự đánh lại
                    var str = LANSTR["error_" + errorcode];
                    if (errorcode == -1)
                        str = LANSTR.errorServer;
                    if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                        str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;
                    NumUnit.confirm(str, function() {
                        Loading.loadRes(res_main, function() {
                            cc.director.runScene(new MainScene());
                        });
                    }, false);
                    return;
                }
                if (!data.data)
                    return;
                var towerWin = data.data.isWin !== 0; // NR: server chạy lại trận ra thua thì hiện thua
                juggler.delayCall(function() {
                    SoundManager.stopAllSound();
                    var fightEnd = new FightEndView(false);
                    fightEnd.setBm(bm);
                    fightEnd.setAttackGroup(attackGroup);
                    fightEnd.setHeroExp(0);
                    fightEnd.setDrop(null);
                    fightEnd.setGroup(bm.attackGroupBackup);
                    fightEnd.setChapterId(null);
                    fightEnd.refreshView(towerWin ? Cache.WIN_WORD : Cache.FAIl);
                    this.addChild(fightEnd);
                    if (typeof NrTowerAuto !== "undefined")
                        NrTowerAuto.onResult(this, fightEnd, towerWin); // NR: thắng -> dừng tự động, tự đóng về màn tháp
                    SoundManager.playMusic(res.battlewinbgm, false);
                }, 5.0, this);
            }, this);

            Loading.add();
            Netty.shared().sendPackage(SVRCMD.AfterTowerFight, [bm.signCode, hero_obj, this.nrFightPara()]);
        }
        else if(MAINSCENE.currentViewStatus == MAINSCENE.NOENDTOWER_VIEW || MAINSCENE.currentViewStatus == MAINSCENE.NOENDTOWER_EX) // 无尽之塔
        {
            this.NOEndFightEnd(bm);
        }
        else
        {
            EventDispatcher.shared().addListener(SVRCMD.AfterFight, function(cmd, data) {
                EventDispatcher.shared().removeListenerByDelgate(this, cmd);
                Loading.remove();
                gamePlayer.isFighting = false;
                var errorcode = pkgReader.getPkgError(data);
                if (errorcode)
                {
                    var str = LANSTR["error_" + errorcode];
                    if (errorcode == -1)
                        str = LANSTR.errorServer;
                    if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                        str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;
                    NumUnit.confirm(str, function() {
                        Loading.loadRes(res_main, function() {
                            cc.director.runScene(new MainScene());
                        });
                    }, false);
                    return;
                }
                // NR: server chạy lại trận để kiểm tra — thắng/thua và sao theo server
                if (data.data && data.data.isWin !== undefined)
                {
                    iswin = data.data.isWin == 1;
                    star = iswin ? (data.data.star || star) : star;
                }
                juggler.delayCall(function() {
                    var isfirst3star = false;
                    if (data.data)
                        isfirst3star = data.data["isFirst3Star"];
                    var fightEnd = new FightEndView(isfirst3star);
                    fightEnd.setBm(bm);
                    fightEnd.setAttackGroup(attackGroup);
                    fightEnd.setStar(star);
                    if (data.data)
                    {
                        fightEnd.setGold(data.data.gold);
                        fightEnd.setDrop(data.data.items);
                    }
                    fightEnd.setHeroExp(Config.chapter[bm.chapterid].hero_exp);
                    if (data.data)
                        fightEnd.setCostSp(data.data.exp);
                    fightEnd.setGroup(bm.attackGroupBackup);
                    fightEnd.setChapterId(bm.chapterid);

                    SoundManager.stopAllSound();
                    if (iswin)
                    {
                        fightEnd.refreshView(Cache.WIN_STAR);
                        SoundManager.playMusic(res.battlewinbgm, false);
                    } else
                    {
                        fightEnd.refreshView(Cache.FAIl);
                        SoundManager.playMusic(res.battlefailbgm, false);
                    }
                    this.addChild(fightEnd);
                }, iswin ? 5 : 3, this);
            }, this);
            Loading.add();
            Netty.shared().sendPackage(SVRCMD.AfterFight, [bm.signCode, iswin, star, this.nrFightPara()]);
        }


    },

    onMoneyDrop: function(key, num) {
        this.goldget += num;
        this._coin.setString(this.goldget.toString());
    },

    onItemDrop: function(key, itemlist, unit) {
        var i = 1;
        while (itemlist.length > 0)
        {
            var box = new BattleBox();
            itemlist.splice(0, 1);

            this._topLayer.addChild(box, 3);

            var px = Math.floor(unit.getCurPosition().x + this._characterLayer.getPosition().x);
            var py = Math.floor(unit.getCurPosition().y + this._characterLayer.getPosition().y);
            box.setPosition(cc.p(px, py));
            var p1 = cc.p(px, py);
            var p2 = cc.p(px - 50 * i, py + 100);
            var p3 = cc.p(px - 70 - 50 * i - Math.floor(Math.random() * 20), 220 + Math.floor(Math.random() * 20));

            var a1 = cc.BezierTo.create(.5, [p1, p2, p3]);
            box.runAction(a1);
            i++;
        }
    },

    onBoxAddOne: function(key) {
        this.boxget += 1;
        this._box.setString(this.boxget);
    },

    /**
     * 战斗结束
     * @param key
     * @param bmlist
     */
    onBattleEnd: function(key, bmlist) {
        //如果有人在跑停下来
        var characters = this._characterLayer.getAllCharacters();
        for (var i in characters)
        {
            if (characters[i].actionState == KACTIONSTATE_WALK)
            {
                characters[i].idle();
            }

            //关闭角色位置同步(清除人物身上特效）
            characters[i].clearBuffEffect();
            characters[i].syncDataPosition = false;
        }

        var bm = bmlist[0];
        if (bm.nrDummy && typeof NrDummy !== "undefined") // NR: bãi tập mộc nhân: không gọi server, hiện tổng sát thương
        {
            NrDummy.showResult(this);
            return;
        }
        if (bm.chapterid > 60000 && bm.chapterid < 60016) // 忍界争霸
        {
            this.expeditionEndHandler(bm);
            juggler.delayCall(this.playWinAction, 1.5, this);
            return;
        }

        if (this.lock && this.firstplay)
        {
            var iswin = bm.result;
            var _this = this;

            // Báo cáo kết quả thật của sàn đấu FightScene về Server cho Arena (Đấu Trường)
            // Video trận (JSON ReplayData) gửi kèm kết quả để server lưu vào lịch sử
            var replayStr = "";
            if (bm.nrRecord) {
                try {
                    var rd = bm.replaydata || BattleManager.shared().replaydata;
                    if (rd) {
                        // Báo kết quả có thể chạy trước khi BattleManager chốt trận: tự điền mốc cuối, kết quả, sát thương
                        // (thiếu maxframetime thì ReplayScene không bao giờ kết thúc)
                        if (!(rd.data.maxframetime > 0)) {
                            var bmgr = BattleManager.shared(), last = 0;
                            if (bmgr._runningout > 0) last = bmgr._runningout * _battle_runningout_split;
                            for (var fk in rd.data) { var t = parseInt(fk, 10); if (String(t) === fk && t > last) last = t; }
                            rd.data.maxframetime = last;
                        }
                        if (rd.data.result === undefined) rd.data.result = !!bm.result;
                        if (!rd.data.d) { try { rd.recDmgTotal(); } catch (e2) {} }
                        replayStr = rd.getStringFromData();
                    }
                } catch (e) { cc.log("replay encode error: " + e); }
            }

            if ((typeof MAINSCENE !== 'undefined' && MAINSCENE.currentViewStatus == MAINSCENE.PK_VIEW) || bm.arenaFoeId) {
                var foeId = bm.arenaFoeId || 0;
                var resultVal = bm.result ? 1 : 0;
                var seedVal = bm.arenaSeed || this.seed || 0;
                try {
                    Netty.shared().sendPackage("ArenaFightReport", [foeId, resultVal, seedVal, replayStr]);
                } catch(e) {
                    cc.log("ArenaFightReport error: " + e);
                }
            }

            if (bm.nrForm && !bm.nrReportCmd) {
                try { NumUnit.prompts((bm.result ? bm.atk_name : bm.def_name) + NR_T(" THẮNG!")); } catch (e) { cc.log("solo result: " + e); }
            }
            if (bm.nrReportCmd) {
                try { Netty.shared().sendPackage(bm.nrReportCmd, [bm.nrReportArg, bm.result ? 1 : 0, bm.arenaSeed || this.seed || 0, replayStr]); } catch (e) { cc.log("report error: " + e); }
            }
            // Trận trong loạt (lôi đài): màn thắng/thua như đấu trường; mũi tên → trận tiếp (hoặc về khi hết loạt)
            var seriesNext = null;
            if (bm.nrNoEndView) {
                seriesNext = function() { if (typeof NR_DarkSeries !== "undefined") NR_DarkSeries.advance(); };
            }
            juggler.delayCall(function() {
                //竞技场挑战
                var fightEnd = seriesNext ? new FightEndView(null, seriesNext, 1) : new FightEndView();
                var attackGroup = [];
                for (var i in bm.attackGroup)
                {
                    attackGroup.push(bm.attackGroup[i].clone());
                }
                fightEnd.setBm(bm);
                //            fightEnd.setStar(3);
                fightEnd.setAttackGroup(attackGroup);
                fightEnd.setGold(0);
                fightEnd.setHeroExp(0);
                fightEnd.setDrop([]);
                fightEnd.setCostSp(0);
                fightEnd.setGroup(bm.attackGroupBackup);
                fightEnd.setChapterId(0);
                if (bm.result)
                    fightEnd.refreshView(Cache.WIN_WORD);
                else
                    fightEnd.refreshView(Cache.FAIl);
                _this.addChild(fightEnd);
            }, iswin ? 5 : 3, this);
        }

        if (this.lock && !this.firstplay)
        {
            this.scheduleOnce(function() {
                //是录像播放，不需要联系服务器
                var fightEnd = new PkVideoEndView(bm);
                this.addChild(fightEnd);
            }, 2);
            return;
        }

        // 据点的掠夺
        if (!this.lock && this.firstplay)
        {
            this.PlunderFightEnd(bm);
            juggler.delayCall(this.playWinAction, 1.5, this);
            return;
        }

        if (!bm.result)
        {
            this.setCurBattleLvl(this.getCurBattleLvl() + 1);
            //如果战败，则弹出失败界面
            this.communicateToSvr();
            return;
        }

        this.setCurBattleLvl(this.getCurBattleLvl() + 1);

        if (this.getCurBattleLvl() == this.bmList.length)
        {
            var callFunc = function()
            {
                this.playWinAction()

                //已是最后一关，弹胜利界面
                this.communicateToSvr();
            }

            juggler.delayCall(callFunc, 1, this);

        } else
        {

            if (BattleManager.shared().ai.isAutoFightOpen())
            {
                //还有其他关卡，自动进入下一关
                this._waitingGo = true;
                juggler.delayCall(this.gotoNextBattle, 2, this);
            } else
            {
                //还有其他关卡，显示继续箭头
                this.goBtn = cc.Sprite.create(UiRes.button_arrow_right);
                this.goBtn.setPosition(cc.pSub(cc.p(WINSIZE.width - 100, WINSIZE.height / 2), BATTLE_POSITION));

                var tween = juggler.tween(this.goBtn, 0.5, { x: this.goBtn.getPosition().x - 30 });
                tween.reverse = true;
                tween.repeatCount = 0;
                this.addAnimation(this.goBtn);

                this._waitingGo = true;

                var self = this;
                var onTouch = cc.EventListener.create({
                    event: cc.EventListener.TOUCH_ONE_BY_ONE,
                    swallowTouches: true, // 只会触发一个
                    onTouchBegan: function(touch, event) {
                        var target = event.getCurrentTarget();
                        var locationInNode = target.convertToNodeSpace(touch.getLocation());
                        var rect = cc.rect(-30, -100, self.goBtn.width + 60, self.goBtn.height + 200);

                        if (cc.rectContainsPoint(rect, locationInNode))
                        {
                            return true;
                        }
                        return false;
                    },

                    onTouchEnded: function(touch, event) {
                        //进入下一关卡
                        self.gotoNextBattle();
                    }
                });
                cc.eventManager.addListener(onTouch, this.goBtn);
            }
        }
    },

    // 据点的抢夺
    PlunderFightEnd: function(bm) {
        var iswin = bm.result;
        var is_win = 1;
        if (!iswin)
        {
            MineralData.PlunderData = null;
            MineralData.PlunderWin = false;
            MineralData.tg_num = 0
            is_win = 0;
        }

        EventDispatcher.shared().addListener(SVRCMD.AfterPlunderTreasure, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, cmd);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                var str = LANSTR["error_" + errorcode];
                if (errorcode == -1)
                    str = LANSTR.errorServer;
                if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                    str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;

                if (! str) {
                    str = "check fight error: " + errorcode
                }

                NumUnit.confirm(str, function() {
                    Loading.loadRes(res_main, function() {
                        cc.director.runScene(new MainScene());
                    });
                }, false);
                return;
            }

            // NR: server chạy lại trận để kiểm tra — thắng/thua theo server
            if (data.data && (data.data.isWin !== undefined || data.data.is_win !== undefined))
            {
                bm.result = !!(data.data.isWin !== undefined ? data.data.isWin : data.data.is_win);
                iswin = bm.result;
            }
            juggler.delayCall(function() {
                var fightEnd = new FightEndView();
                var attackGroup = [];
                for (var i in bm.attackGroup)
                {
                    attackGroup.push(bm.attackGroup[i].clone());
                }
                fightEnd.setBm(bm);
                fightEnd.setAttackGroup(attackGroup);
                fightEnd.setGold(Number(data.data.gold) || 0);
                fightEnd.setHeroExp(0);
                fightEnd.setDrop((data.data.items || []).map(function(item) {
                    return {item_id: item.item_id, amount: item.amount, type: item.type};
                }));
                fightEnd.setCostSp(0);
                fightEnd.setGroup(bm.attackGroupBackup);
                fightEnd.setChapterId(0);
                if (bm.result)
                {
                    fightEnd.refreshView(Cache.WIN_WORD);
                    MineralData.PlunderWin = true;
                    MineralData.tg_num = data.data.tg_num
                    var dd = data.data || {};
                    var res = Number(dd.gold) || 0;
                    (dd.items || []).forEach(function(it) { res += Number(it.amount) || 0; });
                    MineralData.PlunderGain = {res: res, stone: Number(dd.stone) || 0, candy: Number(dd.tg_num) || 0};
                }
                else
                    fightEnd.refreshView(Cache.FAIl);
                this.addChild(fightEnd);

            }, iswin ? 5 : 3, this);

        }, this);

        Loading.add();
        Netty.shared().sendPackage(SVRCMD.AfterPlunderTreasure, [bm.signCode, is_win, this.nrFightPara()]);
    },

    // NR: thao tác tuyệt chiêu từng đợt (BattleManager ghi skillCastList vào từng BattleModle khi hết đợt) + màn hình —
    // server chạy lại trận với đúng đội/seed đã cấp và các thao tác này để kiểm tra kết quả
    nrFightPara: function() {
        var waves = [], steps = [];
        for (var i = 0; i < this.bmList.length; i++)
        {
            if (this.bmList[i].skillCastList)
            {
                waves.push(this.bmList[i].skillCastList);
                steps.push(this.bmList[i].nrSteps || 0);
            }
        }
        return JSON.stringify({ "waves": waves, "steps": steps, "WINSIZE": WINSIZE, "BATTLE_POSITION": BATTLE_POSITION });
    },

    collectFightData: function(bm) {
        return JSON.stringify({
            "skillCastList"     : bm.skillCastList || [],
            "WINSIZE"           : WINSIZE,
            "BATTLE_POSITION"   : BATTLE_POSITION,
        })
    },

    // 无尽之塔结束处理
    NOEndFightEnd: function(bm) {
        var iswin = bm.result;
        var is_win = iswin ? 1 : 0

        EventDispatcher.shared().addListener(SVRCMD.AfterNoEndTowerFight, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, cmd);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                var str = LANSTR["error_" + errorcode];
                if (errorcode == -1)
                    str = LANSTR.errorServer;
                if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                    str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;

                if (! str) {
                    str = "check fight error: " + errorcode
                }
                if (typeof NrTowerAuto !== "undefined")
                    NrTowerAuto.stop(); // NR: lỗi -> dừng tự đánh lại

                NumUnit.confirm(str, function() {
                    Loading.loadRes(res_main, function() {
                        cc.director.runScene(new MainScene());
                    });
                }, false);
                return;
            }

            // NR: server chạy lại trận để kiểm tra — thắng/thua theo server
            if (data.data && (data.data.isWin !== undefined || data.data.is_win !== undefined))
            {
                bm.result = !!(data.data.isWin !== undefined ? data.data.isWin : data.data.is_win);
                iswin = bm.result;
            }
            juggler.delayCall(function() {
                SoundManager.stopAllSound();
                var fightEnd = new FightEndView();
                var attackGroup = [];
                for (var i in bm.attackGroup)
                {
                    attackGroup.push(bm.attackGroup[i].clone());
                }
                fightEnd.setBm(bm);
                fightEnd.setAttackGroup(attackGroup);
                fightEnd.setGold(0);
                fightEnd.setHeroExp(0);
                fightEnd.setDrop([]);
                fightEnd.setCostSp(0);
                fightEnd.setGroup(bm.attackGroupBackup);
                fightEnd.setChapterId(null);
                if (bm.result)
                {
                    fightEnd.refreshView(Cache.WIN_WORD);
                }
                else
                    fightEnd.refreshView(Cache.FAIl);
                this.addChild(fightEnd);
                if (typeof NrTowerAuto !== "undefined")
                    NrTowerAuto.onResult(this, fightEnd, !!bm.result); // NR: tự đánh lại: thua -> đánh tiếp, thắng -> dừng + về tháp
                SoundManager.playMusic(res.battlewinbgm, false);

            }, iswin ? 5 : 3, this);

        }, this);


        Loading.add();
        Netty.shared().sendPackage(SVRCMD.AfterNoEndTowerFight, [bm.signCode, is_win, this.nrFightPara()]);
    },

    /**
     * 争霸赛结束处理
     * @param bm
     */
    expeditionEndHandler: function(bm) {
        var attackGroup = [];
        for (var i in bm.attackGroup)
        {
            attackGroup.push(bm.attackGroup[i].clone());
        }

        var attackGroupBackup = bm.attackGroupBackup;
        if (bm.attackGroupBackup == null || bm.attackGroupBackup.length == 0)
        {
            attackGroupBackup = bm.attackGroup;
        }
        var defenceGroupBackup = bm.defenceGroupBackup;
        if (bm.defenceGroupBackup == null || bm.defenceGroupBackup.length == 0)
        {
            defenceGroupBackup = bm.defenceGroup;
        }

        var hero_obj = {};  // 自己英雄数据
        var hire_obj = {};  // 佣兵数据
        for (var i in attackGroupBackup)
        {
            if (attackGroupBackup[i].hero.id <= Hero.Hire_ID_BASE)
            {
                hero_obj[attackGroupBackup[i].hero.id] = {
                    id: attackGroupBackup[i].hero.id,
                    hp: attackGroupBackup[i].getHp(),
                    power: attackGroupBackup[i].getPower()
                }
            } else
            {        // 当为佣兵时
                hire_obj[attackGroupBackup[i].hero.id] = {
                    id: attackGroupBackup[i].hero.id,
                    hp: attackGroupBackup[i].getHp(),
                    power: attackGroupBackup[i].getPower()
                }
            }
        }
        var npc_obj = {};   // 敌方英雄数据
        for (var i in defenceGroupBackup)
        {
            npc_obj[defenceGroupBackup[i].hero.id] = {
                id: defenceGroupBackup[i].hero.id,
                hp: defenceGroupBackup[i].getHp(),
                power: defenceGroupBackup[i].getPower()
            }
        }

        var iswin = bm.result;
        var is_win = iswin ? 1 : 0;

        // 防作弊
        var isDieAll = true;
        for (var i in defenceGroupBackup)
        {
            if (defenceGroupBackup[i].getHp() > 0)
            {
                isDieAll = false;
            }
        }
        if (!iswin && isDieAll)
        {   // 当打输 并且 对方全死（作弊时会出现）
            juggler.delayCall(function() {
                var fightEnd = new FightEndView();
                fightEnd.setBm(bm);
                fightEnd.setAttackGroup(attackGroup);
                //                fightEnd.setStar(star);
                fightEnd.setGold(0);
                fightEnd.setHeroExp(0);
                fightEnd.setDrop([]);
                fightEnd.setCostSp(0);
                fightEnd.setGroup(bm.attackGroupBackup);
                fightEnd.setChapterId(0);
                if (bm.result)
                    fightEnd.refreshView(Cache.WIN_WORD);
                else
                    fightEnd.refreshView(Cache.FAIl);
                cc.director.getRunningScene().addChild(fightEnd, 10);
            }, iswin ? 5 : 3, this);

            return;
        }

        var _this = this;
        EventDispatcher.shared().addListener(SVRCMD.AfterNinjaFight, function(cmd, data) {
            EventDispatcher.shared().removeListenerByDelgate(this, cmd);
            Loading.remove();
            var errorcode = pkgReader.getPkgError(data);
            if (errorcode)
            {
                var str = LANSTR["error_" + errorcode];
                if (errorcode == -1)
                    str = LANSTR.errorServer;
                if (!str) // NR: mã lỗi không có chữ sẵn (vd "Mã trận không hợp lệ") -> câu của server, không để hộp trống
                    str = (typeof NR_T === "function" ? NR_T(pkgReader.getErrorMsg(data) || "") : pkgReader.getErrorMsg(data)) || LANSTR.errorServer;
                NumUnit.confirm(str, function() {
                    Loading.loadRes(res_main, function() {
                        cc.director.runScene(new MainScene());
                    });
                }, false);
                return;
            }
            // NR: server chạy lại trận để kiểm tra — thắng/thua theo server
            var srvWin = (data.data && data.data.isWin !== undefined) ? !!data.data.isWin : bm.result;
            juggler.delayCall(function() {
                var fightEnd = new FightEndView();
                fightEnd.setBm(bm);
                fightEnd.setAttackGroup(attackGroup);
                //                fightEnd.setStar(star);
                fightEnd.setGold(0);
                fightEnd.setHeroExp(0);
                fightEnd.setDrop([]);
                fightEnd.setCostSp(0);
                fightEnd.setGroup(bm.attackGroupBackup);
                fightEnd.setChapterId(0);
                if (srvWin)
                    fightEnd.refreshView(Cache.WIN_WORD);
                else
                    fightEnd.refreshView(Cache.FAIl);
                cc.director.getRunningScene().addChild(fightEnd, 10);
            }, srvWin ? 5 : 3, this);
        }, _this);
        Loading.add();
        Netty.shared().sendPackage(SVRCMD.AfterNinjaFight, [bm.signCode, is_win, hero_obj, npc_obj, hire_obj, this.nrFightPara()]);
    },

    /**
     * 播放胜利动作
     */
    playWinAction: function() {
        var characters = this._characterLayer.getAllCharacters();
        for (var i in characters)
        {
            if (characters[i].actionState != KACTIONSTATE_KNOCKEDOUT)
            {
                characters[i].clearBuffEffect();
                characters[i].win();
            }
        }
        cc.audioEngine.stopMusic(false);
        SoundManager.playEffect(res.battleApplauseBgm, false);
    },

    //进入下一关卡
    gotoNextBattle: function() {
        if (!this._waitingGo)
        {
            return;
        }

        //清除人物身上特效
        var characters = this._characterLayer.getAllCharacters();
        for (var i = 0; i < characters.length; i++)
        {
            characters[i].clearAnimations();
        }

        if (this.goBtn != null)
        {
            this.removeAnimation(this.goBtn);
            this.goBtn = null;
        }

        //移动角色
        this.schedule(this.moveCharacterToNext, .01);
        this._movingNext = true;

        //为每个角色回复生命和能量
        var bm = BattleManager.shared().battleModle;
        var atkgroup = bm.attackGroup;
        for (var i = 0; i < atkgroup.length; i++)
        {
            //回复血量
            var unit = atkgroup[i];
            if (unit.getHp() > 0)
            {
                var resume = Math.floor(unit.getMaxHp() * (
                    (unit.hero.type == 1 ? .2 : (
                        unit.hero.type == 2 ? .15 : .1
                    ))
                ));
                unit.setHp(unit.getHp() + resume);
                var character = null;
                var characters = this._characterLayer.getAllCharacters();
                for (var j in characters)
                {
                    if (characters[j].data == unit)
                    {
                        character = characters[j];
                        break;
                    }
                }
                if (character != null)
                {
                    FightDataManager.instance().flyNumber(character, resume, 0, 1);
                }
                unit.setPower(unit.getPower() + 10);
            }

        }

        //满能量声音重置
        this.fightHudPanel.resetBaSound();

        this._waitingGo = false;
    },

    moveCharacterToNext: function(dt) {
        var minpos = 9999;
        for (var i = 0; i < this._characterLayer._charactersArr.length; i++)
        {
            var c = this._characterLayer._charactersArr[i];
            if (!c || c.actionState == KACTIONSTATE_KNOCKEDOUT) continue;
            c.syncDataPosition = false
            c.setScale(1);
            c.walk();
            c.x += 7 * BattleManager.shared().getSpeed();
            minpos = Math.min(minpos, c.x);
        }

        //如果最小位置的角色已出画面，则停止移动，初始化战斗场景准备进入下一场战斗
        if (minpos > WINSIZE.width - this._characterLayer.x + 100)
        {
            this.unschedule(this.moveCharacterToNext);
            this._movingNext = false;
            this.cleanBattleView();
            this.onDataReady();
        }
    },

    // getBattleModel: function (jsonObj) {
    //     var alist = jsonObj.agroup;
    //     var blist = jsonObj.dgroup;
    //     var bm = new BattleModle();
    //     var ag = new Array();
    //     var dg = new Array();

    //     for (var i = 0; i < alist.length; i++)
    //     {
    //         var unit = UnitGenerater.gen(alist[i]);
    //         unit.id = i + 1;
    //         ag.push(unit);
    //     }

    //     for (var j = 0; j < blist.length; j++)
    //     {
    //         var unit = UnitGenerater.gen(blist[j]);
    //         unit.id = 11 + j;
    //         dg.push(unit);
    //     }

    //     bm.attackGroup = ag;
    //     bm.defenceGroup = dg;

    //     return bm;
    // },

    // getChapterBattleModel:function (jsonObj) {
    //     var alist = jsonObj.agroup;
    //     var bm = new BattleModle();
    //     var ag = new Array();
    //     var dg = new Array();

    //     for (var i = 0; i < alist.length; i++)
    //     {
    //         var unit = UnitGenerater.gen(alist[i]);
    //         unit.id = i + 1;
    //         ag.push(unit);
    //     }

    //     var waveData = Config.chapter_npc[jsonObj.chapter_id][jsonObj.difficulty][jsonObj.wave]

    //     for (var k = 0; k < waveData.length; k++)
    //     {
    //         var mu = MonsterUnitGenerater.gen(waveData[k].hero_id, waveData[k].hero_quality, waveData[k].hero_level, waveData[k].isboss == 1);
    //         mu.id = 11 + k;
    //         dg.push(mu);
    //     }

    //     bm.attackGroup = ag;
    //     bm.defenceGroup = dg;
    //     return bm;
    // },

    onDataReady: function() {
        // var m = testBattleData
        // var bm = this.getChapterBattleModel(m)
        // this.seed = m.seed
        // var para = null
        // var para = JSON.parse(m["para"])

        var bm = this.bmList[this.getCurBattleLvl()];
        if (this.getCurBattleLvl() > 0)
        {
            this.changeBackground(this.bglist[this.getCurBattleLvl()]);


            //同步Unit的血量和能量
            var obm = this.bmList[this.getCurBattleLvl() - 1];
            for (var i = 0; i < obm.attackGroupBackup.length; i++)
            {
                for (var j = 0; j < bm.attackGroup.length; j++)
                {
                    if (obm.attackGroupBackup[i].id == bm.attackGroup[j].id)
                    {
                        bm.attackGroup[j].setHp(obm.attackGroupBackup[i].getHp());
                        bm.attackGroup[j].setPower(obm.attackGroupBackup[i].getPower());

                        var av = this.fightHudPanel.getAvatarByUnitid(bm.attackGroup[j].id);
                        if (av)
                        {
                            av.unit = bm.attackGroup[j];
                            av.setPersetHMImmd();
                        }
                    }
                }
            }
        }

        //战斗开始
        BattleManager.shared().init();
        if (bm) bm.seed = this.seed;
        // BattleManager.shared().beginWithModle(bm, false, this.seed, para);
        // bm.nrRecord: ghi hình trận (đấu trường / lôi đài) để gửi server lưu, xem lại trong lịch sử
        BattleManager.shared().beginWithModle(bm, !!(bm && bm.nrRecord), this.seed);
        if (this.lock)
        {
            BattleManager.shared().ai.autoFight(true);
        }

        this.refreshFloor();

        if (this.getCurBattleLvl() == 0)
        {
            if (BattleManager.shared().battleModle)
            {
                var g = null;
                if (BattleManager.shared().battleModle.isAttackAvatar)
                    g = BattleManager.shared().battleModle.attackGroup;
                else
                    g = BattleManager.shared().battleModle.defenceGroup;
                this.fightHudPanel.setData(g);
            }
        }

        // 是否有对话
        if (bm.chapterid == gameMap.chapterNow)
        {
            for (var wave in Config.dialog[bm.chapterid])
            {
                if (this.getCurBattleLvl() + 1 == wave)
                {
                    var lastChapter = parseInt(gameMap.lastDialogId / 10);
                    var lastWave = gameMap.lastDialogId % 10;
                    if (lastChapter != bm.chapterid || lastWave < wave)
                    {
                        this.scheduleOnce(function() {
                            this.onPauseDialog();

                            var fightDialog = new FightDialog(Config.dialog[bm.chapterid][wave], null, BattleManager.shared().ai.isAutoFightOpen());
                            cc.director.getRunningScene().addChild(fightDialog, 2);
                        }, 0.5);
                    }
                    break;
                }
            }
        }
    },

    refreshFloor: function() {
        this._floorTxt.setString((this.getCurBattleLvl() + 1));
        if (this.getCurBattleLvl() + 1 == this.bmList.length && this.bmList.length == 1)
        {
            this._floorTxt.setVisible(false);
            this._floorTxt2.setVisible(false);
        } else
        {
            this._floorTxt.setVisible(true);
            this._floorTxt2.setVisible(true);
        }
    },

    getCurBattleLvl: function() {
        if (this.curbattleLevel == 0)
        {
            this.setCurBattleLvl(0);
        }
        var rtn = zip_inflate(this.curbattleLevel);
        return rtn;
    },

    setCurBattleLvl: function(lv) {
        lv = zip_deflate(lv);
        this.curbattleLevel = lv;
    }


});

FightLayer.create = function(bglist, bmlist, lock, canauto, firstplay, seed) {
    var layer = new FightLayer();

    if (layer && layer.initWith(bglist, bmlist, lock, canauto, firstplay, seed))
    {
        return layer;
    }
    return null;
};


/**
 * 角色人物层
 */
var CharacterLayer = cc.Layer.extend({

    /**
     * 角色动画数据
     */
    _charactersArr: null,

    init: function() {
        var bRect = false;
        if (this._super())
        {
            this._charactersArr = [];
            this._charactersById = Object.create(null);
            this.setPosition(BATTLE_POSITION);
            this.setAnchorPoint(cc.p(0, 0));
            bRect = true;
        }

        return bRect;
    },

    updateZOrder: function(dt) {
        if (!this._charactersArr || !this._charactersArr.length) return;

        for (var i = 0; i < this._charactersArr.length; ++i)
        {
            for (var j = i + 1; j < this._charactersArr.length; j++)
            {
                //如果Y值较小，Z值也较小时
                if (this._charactersArr[i].y < this._charactersArr[j].y && this._charactersArr[i].getLocalZOrder() < this._charactersArr[j].getLocalZOrder())
                {
                    //如果角色正在飞行中，则不排序
                    if (!this._charactersArr[i].syncDataPosition || !this._charactersArr[j].syncDataPosition)
                    {
                        continue;
                    }
                    FightDataManager.instance().reorderCharactersByAltitude();
                    return; // A single full reorder resolves all inversions for this frame.
                }
            }
        }
    },

    clear: function() {
        if (!this._charactersArr || !this._charactersArr.length) return;

        while (this._charactersArr.length > 0)
        {
            this.removeCharacter(this._charactersArr[0]);
        }
    },

    addCharacter: function(character) {
        juggler.add(character);
        this.addChild(character);
        this._charactersArr.push(character);
        if (!this._charactersById[character.data.id]) this._charactersById[character.data.id] = character;
    },

    removeCharacter: function(character) {
        var characters = this._charactersArr;
        var index = characters.indexOf(character);
        if (index >= 0)
        {
            characters.splice(index, 1);
            if (this._charactersById[character.data.id] === character) {
                delete this._charactersById[character.data.id];
                for (var j = 0; j < characters.length; j++) {
                    if (characters[j].data.id == character.data.id) { this._charactersById[character.data.id] = characters[j]; break; }
                }
            }
            juggler.remove(character);
            juggler.removeTweens(character);
            skillJuggler.remove(character);
            skillJuggler.removeTweens(character);
            character.clearAnimations();
            character.removeFromParent();
        }
    },

    /**
     * 获取所有角色
     */
    getCharacterById: function(id) {
        return this._charactersById[id] || null;
    },

    getAllCharacters: function() {
        return this._charactersArr;
    }

});


CharacterLayer.create = function() {
    var layer = new CharacterLayer();
    if (layer && layer.init())
    {
        return layer;
    }
    return null;
};

/**
 * 战斗场景
 */
var FightScene = cc.Scene.extend({
    bglist: null,
    bmlist: null,
    canauto: false,
    signcode: null,
    lock: false,
    battleDone: false,
    layer: null,
    firstplay: false,

    onEnter: function() {
        this._super();

        if (cc.sys.isNative)
        {
            dgb.Cocos2dxFactory.destroyInstance();
        }
        if (this.bmlist == null || this.bmlist.length == 0 || this.bglist == null || this.bglist.length == 0)
        {
            cc.log("没有战斗模型");
            return;
        }
        var layer = FightLayer.create(this.bglist, this.bmlist, this.lock, this.canauto, this.firstplay, this.seed);
        this.layer = layer;
        this.addChild(layer);

        // 告知服务器 进入战斗
        gameGuide.setGuideResult("enterFight", 1);

        //初始化战斗监听
        FightDataManager.instance().initBattle();

        SoundManager.stopAllSound();
        if (SoundManager.isEnabled)
        {
            if (MAINSCENE.currentViewStatus == MAINSCENE.PK_VIEW)
            {
                SoundManager.playMusic(res.pkBgm);
            } else if (MAINSCENE.currentViewStatus == MAINSCENE.WAR_VIEW)
            {
                SoundManager.playMusic(res.war_battle);
            } else if (MAINSCENE.currentViewStatus == MAINSCENE.CROSS_WAR_VIEW)
            {
                SoundManager.playMusic(res.cross_war_battle);
            }
            else
            {
                SoundManager.playMusic(res.battlebgm);
            }
        }

        this.battleDone = false;
        this.scheduleUpdate();
    },

    update: function(dt) {
        this._super(dt);
        departJuggler.update(dt);
    },

    onExit: function() {
        juggler.purge();
        skillJuggler.purge();
        departJuggler.purge();
        FightDataManager.destroyInstance();
        SkillHelper.destroyInstance();
        BattleManager.destroyInstance();
        this.bglist = null;
        this.bmlist = null;
        SoundManager.stopAllSound();
        Loading.removeRes(res_fight);
        BattleManager.shared().resetActionSpeed(1);

        cc.sys.garbageCollect();

        this._super();
    },

    cleanup: function() {
        cc.eventManager.removeAllListeners();
        this._super();
    },

    /**
     * 设置战斗场景数据
     * @param bkglist
     * @param battlemodlelist
     * @param signCode          验证信息
     * @param lock              自动战斗锁定 pk
     * @param canauto           显示 自动战斗按钮
     * @param firstplay         pk第一播放（是否为录像） || 据点的掠夺 true
     */
    setBattleData: function(bkglist, battlemodlelist, signCode, lock, canauto, firstplay, seed) {
        this.canauto = canauto;
        this.bglist = bkglist;
        this.bmlist = battlemodlelist;
        this.signcode = signCode;
        this.lock = lock;
        this.seed = seed;
        if (firstplay != undefined)
        {
            this.firstplay = firstplay;
        }
    }
});

/* ===== Giao diện trận cục bộ: bố cục gọn ở giữa, avatar ra hai góc, thanh điều khiển nhỏ, biểu tượng hiệu ứng ===== */
var NR_BATTLE_SCALE = 0.8;      // thu nhỏ khung chiến trường
var NR_MAX_ICONS = 4;           // số biểu tượng tối đa hiện ngoài màn, phần còn lại xem trong bảng chi tiết
var NR_SAFE = 84;               // lề an toàn hai bên (tai thỏ, góc bo của iPhone: màn rộng 1386 x 640 với FIXED_HEIGHT)
var NR_ICON = 20;               // cạnh biểu tượng hiệu ứng (đơn vị chiến trường)
var NR_AOE_SCALE = 2.0;         // chiêu diện rộng: hiệu ứng phóng to cho cả đội

// biểu tượng, màu, tên và giải thích cho từng loại hiệu ứng (theo SKILLEFFECT_*)
var NR_FX = {
    3: ['HP', [60, 170, 90], NR_T('Máu tối đa'), NR_T('Thay đổi giới hạn máu')],
    4: ['CP', [210, 120, 40], NR_T('Công phép'), NR_T('Thay đổi sức công phép')],
    5: ['Ch', [130, 90, 220], NR_T('Choáng'), NR_T('Không thể hành động')],
    7: ['CV', [210, 120, 40], NR_T('Công vật lý'), NR_T('Thay đổi sức công vật lý')],
    8: ['TV', [60, 130, 200], NR_T('Thủ vật lý'), NR_T('Thay đổi phòng thủ vật lý')],
    9: ['TP', [60, 130, 200], NR_T('Thủ phép'), NR_T('Thay đổi phòng thủ phép')],
    10: [NR_T('Né'), [80, 180, 160], NR_T('Né tránh'), NR_T('Thay đổi tỉ lệ né')],
    11: [NR_T('TĐ'), [200, 170, 50], NR_T('Tốc đánh'), NR_T('Thay đổi tốc độ đánh')],
    12: ['Kh', [60, 150, 210], NR_T('Khiên vật lý'), NR_T('Hấp thụ sát thương vật lý')],
    13: [NR_T('VĐ'), [230, 200, 80], NR_T('Miễn sát thương'), NR_T('Không nhận sát thương')],
    14: [NR_T('Câm'), [150, 90, 170], NR_T('Câm lặng'), NR_T('Không dùng được chiêu')],
    15: ['PS', [200, 90, 90], NR_T('Phản sát thương'), NR_T('Phản một phần sát thương nhận vào')],
    16: [NR_T('Loạn'), [190, 80, 150], NR_T('Hỗn loạn'), NR_T('Đánh nhầm đồng đội')],
    17: ['HS', [90, 190, 120], NR_T('Hồi sinh'), NR_T('Sẽ hồi sinh khi gục')],
    19: ['+HP', [60, 190, 100], NR_T('Hồi máu theo nhịp'), NR_T('Hồi máu đều đặn')],
    20: ['NL', [90, 150, 230], NR_T('Năng lượng'), NR_T('Tăng năng lượng')],
    22: [NR_T('Ẩn'), [120, 120, 140], NR_T('Biến mất'), NR_T('Không bị chọn làm mục tiêu')],
    23: [NR_T('Đ'), [170, 110, 60], NR_T('Định thân'), NR_T('Không di chuyển được')],
    24: ['Kh', [60, 150, 210], NR_T('Khiên chakra'), NR_T('Hấp thụ sát thương phép')],
    26: [NR_T('Cháy'), [220, 90, 40], NR_T('Bị thiêu'), NR_T('Mất máu theo nhịp')],
    27: [NR_T('Ếch'), [90, 170, 70], NR_T('Hóa ếch'), NR_T('Bị biến thành ếch')],
    28: ['+ST', [220, 110, 60], NR_T('Thêm sát thương'), NR_T('Mỗi đòn gây thêm sát thương')],
    30: ['CS', [150, 110, 200], NR_T('Cộng sinh'), NR_T('Chia sẻ sát thương nhận vào')],
    31: ['HH', [90, 190, 120], NR_T('Đổi sát thương thành máu'), NR_T('Sát thương nhận vào biến thành hồi máu')],
    32: [NR_T('Hút'), [200, 60, 90], NR_T('Hút máu'), NR_T('Đòn đánh hồi máu cho bản thân')],
    33: ['BT', [230, 200, 80], NR_T('Bất tử tạm thời'), NR_T('Không chết trong thời gian này')],
    35: [NR_T('Tù'), [60, 120, 200], NR_T('Nhà tù nước'), NR_T('Bị giam, không hành động')],
    36: ['Y', [90, 190, 150], NR_T('Y thuật chakra'), NR_T('Hồi máu bằng chakra')],
    38: ['Kh', [60, 150, 210], NR_T('Khiên hấp thụ'), NR_T('Hấp thụ một lượng sát thương')],
    42: [NR_T('Ngủ'), [100, 100, 190], NR_T('Ngủ'), NR_T('Không hành động cho đến khi bị đánh thức')],
    45: ['ST', [220, 90, 40], NR_T('Sát thương vật lý theo nhịp'), NR_T('Chịu sát thương đều đặn')],
    46: ['ST', [150, 90, 210], NR_T('Sát thương phép theo nhịp'), NR_T('Chịu sát thương đều đặn')],
    47: ['NL', [90, 150, 230], NR_T('Hồi năng lượng theo nhịp'), NR_T('Tăng năng lượng đều đặn')],
    48: [NR_T('Cuồng'), [210, 90, 60], NR_T('Cuồng nộ'), NR_T('Tăng công mỗi khi một địch gục')],
    52: ['HH', [90, 190, 120], NR_T('Hiệu quả hồi máu'), NR_T('Thay đổi lượng máu hồi được')],
    53: ['GH', [140, 140, 160], NR_T('Giới hạn năng lượng'), NR_T('Hạn chế thu năng lượng')],
    54: ['GH', [140, 140, 160], NR_T('Giới hạn buff'), NR_T('Hạn chế hiệu ứng có lợi')],
    55: [NR_T('ƯC'), [140, 90, 90], NR_T('Áp chế chỉ số'), NR_T('Giảm các chỉ số trừ sát thương vật lý')],
    56: ['TS', [200, 120, 60], NR_T('Tích sát thương'), NR_T('Gom sát thương nhận vào rồi xả ở chiêu cuối')],
    57: [NR_T('Ôm'), [160, 100, 100], NR_T('Bị ôm kéo'), NR_T('Bị giữ lại')],
    58: [NR_T('Né'), [80, 180, 160], NR_T('Né đòn'), NR_T('Có cơ hội né đòn')],
    59: ['CM', [220, 150, 40], NR_T('Chí mạng vật lý'), NR_T('Thay đổi tỉ lệ chí mạng vật lý')],
    60: ['CM', [160, 100, 220], NR_T('Chí mạng phép'), NR_T('Thay đổi tỉ lệ chí mạng phép')],
    61: [NR_T('Độc'), [140, 70, 140], NR_T('Dấu chí tử'), NR_T('Chồng dấu để gây sát thương lớn')],
    65: ['Ch', [130, 90, 220], NR_T('Choáng không gỡ được'), NR_T('Không thể hành động, không xóa được')],
    67: [NR_T('Vững'), [150, 150, 100], NR_T('Miễn đẩy lùi'), NR_T('Không bị hất tung hay đẩy lùi')],
    68: ['HP', [60, 170, 90], NR_T('Máu tối đa (mạnh)'), NR_T('Tăng giới hạn máu')]
};

// hình biểu tượng (emoji hệ thống) cho từng hiệu ứng; không có thì dùng chữ viết tắt
var NR_GLYPH = {
    3: '\u2764', 68: '\u2764', 4: '\u2728', 7: '\u2694', 8: '\uD83D\uDEE1', 9: '\uD83D\uDD2E', 10: '\uD83D\uDCA8', 58: '\uD83D\uDCA8',
    11: '\u26A1', 12: '\uD83D\uDEE1', 24: '\uD83D\uDD35', 38: '\uD83D\uDEE1', 13: '\u2B50', 33: '\u2B50', 5: '\uD83D\uDCAB', 65: '\uD83D\uDCAB',
    14: '\uD83E\uDD10', 15: '\uD83D\uDD01', 16: '\uD83C\uDF00', 17: '\uD83D\uDD04', 19: '\uD83D\uDC9A', 36: '\uD83D\uDC9A', 52: '\uD83D\uDC9A',
    20: '\uD83D\uDD0B', 47: '\uD83D\uDD0B', 22: '\uD83D\uDC7B', 23: '\u2693', 26: '\uD83D\uDD25', 27: '\uD83D\uDC38', 28: '\uD83D\uDCA5',
    30: '\uD83D\uDD17', 31: '\uD83E\uDE78', 32: '\uD83E\uDE78', 35: '\uD83D\uDCA7', 42: '\uD83D\uDCA4', 45: '\u2620', 46: '\u2620',
    48: '\uD83D\uDE21', 53: '\u26D4', 54: '\u26D4', 55: '\u2B07', 56: '\uD83D\uDCA3', 57: '\u270B', 59: '\uD83C\uDFAF', 60: '\uD83C\uDFAF',
    61: '\uD83D\uDC80', 67: '\u26F0'
};
function NR_glyphLabel(def, status, size) {
    var g = NR_GLYPH[status];
    return g ? new cc.LabelTTF(g, 'Arial', size) : new cc.LabelTTF(def[0], 'Arial', def[0].length > 2 ? 9 : 12);
}
var NR_DEBUFF = { 5: 1, 14: 1, 16: 1, 23: 1, 26: 1, 27: 1, 35: 1, 42: 1, 45: 1, 46: 1, 57: 1, 61: 1, 65: 1 };
// hiệu ứng tức thời, không phải hiệu ứng kéo dài
var NR_INSTANT = { 1: 1, 2: 1, 6: 1, 18: 1, 21: 1, 25: 1, 29: 1, 39: 1, 40: 1, 43: 1, 44: 1, 49: 1, 50: 1, 62: 1, 63: 1, 64: 1, 66: 1 };

function NR_fmtVal(v) {
    if (!v) return '';
    var n = Math.abs(v) <= 5 ? Math.round(v * 1000) / 10 + '%' : String(Math.round(v));
    return (v > 0 ? '+' : '') + n;
}

// ---------------------------------------------------------------- khởi tạo giao diện
function NR_battleInit(scene) {
    NR_applyView(scene);
    NR_setupHud(scene);
    NR_setupTop(scene);
    NR_setupControls(scene);
    NR_trackBuffs(scene);
    NR_intro(scene);
}


// vào trận: cả hai đội đi bộ từ hai phía vào vị trí như lúc đánh quái, trận bắt đầu sau khi đứng vào chỗ
function NR_intro(scene) {
    var chars = scene._characterLayer ? scene._characterLayer.getAllCharacters() : [];
    if (!chars.length) return;
    var bmgr = BattleManager.shared(), DUR = 1.4, DIST = 520, t = 0, list = [];
    scene._nrIntroing = true;
    bmgr.pauseProcess();
    scene.unschedule(scene.render);
    scene.unschedule(scene.onCountdown);
    for (var i = 0; i < chars.length; i++) {
        var ch = chars[i], right = ch.data.getCurPosition().x > 960;
        list.push({ ch: ch, x: ch.x, dx: right ? DIST : -DIST });
        ch.syncDataPosition = false;
        ch.x = ch.x + (right ? DIST : -DIST);
        ch.walk();
    }
    var tick = function(dt) {
        t += dt;
        var k = Math.min(1, t / DUR), e = 1 - (1 - k) * (1 - k);
        for (var j = 0; j < list.length; j++) list[j].ch.x = list[j].x + list[j].dx * (1 - e);
        juggler.update(dt);
        skillJuggler.update(dt);
        scene._characterLayer.updateZOrder(dt);
        if (k >= 1) {
            scene.unschedule(tick);
            for (var m = 0; m < list.length; m++) {
                list[m].ch.x = list[m].x;
                list[m].ch.syncDataPosition = true;
                list[m].ch.idle();
            }
            scene._nrIntroing = false;
            scene.onResume();
        }
    };
    scene.schedule(tick, 0);
}

function NR_applyView(scene) {
    var W = WINSIZE.width, H = WINSIZE.height, s = NR_BATTLE_SCALE;
    var px = W / 2 - 960 * s, py = H * 0.5 + 8 - 175 * s;
    var layers = [scene._animationDownLayer, scene._characterLayer, scene._animationLayer];
    for (var i = 0; i < layers.length; i++) {
        if (!layers[i]) continue;
        layers[i].setScale(s);
        layers[i].setPosition(px, py);
    }
    var ov = scene._nrOverlay = cc.Layer.create();
    ov.setScale(s);
    ov.setPosition(px, py);
    scene.addChild(ov, -2);
}

// avatar hai đội ra hai góc, thu nhỏ, dãn đều theo chiều dọc; hiệu ứng nằm ngay trên từng avatar
// chế độ tự động gọi lệnh ra chiêu của avatar MỖI KHUNG HÌNH cho tới khi engine nhận lệnh; nếu đầu hàng chờ bị kẹt thì lệnh và tiếng bíp chồng chất làm đơ máy.
// Mỗi tướng chỉ nhận một lệnh trong 0,8 giây, không xếp lệnh trùng, lệnh tồn quá 3 giây hoặc của tướng đã gục bị bỏ
function NR_guardCast(av) {
    var orig = av.callbackfun;
    if (!orig || av._nrGuarded) return;
    av._nrGuarded = true;
    av.callbackfun = function() {
        var now = Date.now();
        if (this._nrLast && now - this._nrLast < 800) return;
        var q = BattleManager.shared().clientSkillCastList;
        if (q) for (var k = 0; k < q.length; k++) if (q[k].unit_id === this.unit.id) return;
        this._nrLast = now;
        orig.call(this);
        if (q) for (var m = q.length - 1; m >= 0; m--) if (q[m].unit_id === this.unit.id) { q[m]._nrT = now; break; }
    };
}

function NR_setupHud(scene) {
    var panel = scene.fightHudPanel;
    if (!panel) return;
    var W = WINSIZE.width, H = WINSIZE.height;
    panel.setPosition(0, 0);
    var kids = panel.getChildren();
    if (kids.length) kids[0].setVisible(false);
    var list = panel._baList || [];
    var dg = BattleManager.shared().battleModle.defenceGroup;
    var n = Math.max(list.length, dg.length);
    var top = H - 128, step = n > 1 ? Math.min(118, (top - 56) / (n - 1)) : 0;
    scene._nrAv = {};
    for (var i = 0; i < list.length; i++) {
        list[i].setScale(0.55);
        list[i].setPosition(cc.p(NR_SAFE, top - i * step));
        scene._nrAv[list[i].unit.id] = { x: NR_SAFE, y: top - i * step, right: false, unit: list[i].unit };
        NR_guardCast(list[i]);
    }
    for (var j = 0; j < dg.length; j++) {
        var u = dg[j];
        var av = new BattleAvatar();
        av.initWith('#head_' + Hero.getHeroAwakenIconId(u.hero) + '.jpg', u, function() {});
        av.setScale(0.55);
        var ax = W - NR_SAFE - 56;
        av.setPosition(cc.p(ax, top - j * step));
        panel.addChild(av);
        scene._nrAv[u.id] = { x: ax, y: top - j * step, right: true, unit: u };
    }
}

function NR_setupTop(scene) {
    var top = scene._topLayer, H = WINSIZE.height;
    if (!top) return;
    var kids = top.getChildren();
    for (var i = 0; i < kids.length; i++) {
        if (!(kids[i] instanceof cc.Menu) && kids[i].getPositionX() >= 330) kids[i].setVisible(false);
    }
    if (scene._btn_auto) { cc.eventManager.removeListeners(scene._btn_auto); scene._btn_auto.setVisible(false); }
    if (scene._btn_speed) { cc.eventManager.removeListeners(scene._btn_speed); scene._btn_speed.setVisible(false); }
    top.setScale(0.6);
    top.setPosition(NR_SAFE * 0.6, H * 0.4);
}

// tạm dừng giữa trận để xem hiệu ứng (không hiện bảng thoát)
function NR_pause(scene, on) {
    if (!!scene._nrPaused === !!on) return;
    scene._nrPaused = !!on;
    if (on) {
        BattleManager.shared().pauseProcess();
        scene.pause();
        scene.unschedule(scene.render);
        scene.unschedule(scene.onCountdown);
    } else {
        scene.onResume();
    }
    if (scene._nrPauseItem) scene._nrPauseItem.setString(on ? NR_T('Tiếp tục') : NR_T('Dừng'));
}

function NR_setupControls(scene) {
    var W = WINSIZE.width, H = WINSIZE.height;
    var menu = new cc.Menu();
    menu.setPosition(0, 0);
    scene.addChild(menu, -1);
    var R = W - NR_SAFE;
    var speeds = [['x0.5', 0.5, R - 245], ['x1', 1, R - 185], ['x1.5', 1.5, R - 125], ['x2', 2, R - 65]];
    scene._nrSpeedItems = [];
    var cur = BattleManager.shared().getSpeed() || 1;
    if (cur > 2) BattleManager.shared().setSpeed(2);
    var paint = function() {
        for (var k = 0; k < scene._nrSpeedItems.length; k++) {
            var it = scene._nrSpeedItems[k];
            it.setColor(it._nrV === (BattleManager.shared().getSpeed() || 1) ? cc.color(255, 214, 90) : cc.color(210, 214, 222));
        }
    };
    for (var i = 0; i < speeds.length; i++) (function(def) {
        var it = new cc.MenuItemFont(def[0], function() { BattleManager.shared().setSpeed(def[1]); paint(); }, scene);
        it.setFontSize(18);
        it._nrV = def[1];
        it.setPosition(def[2], H - 22);
        menu.addChild(it);
        scene._nrSpeedItems.push(it);
    })(speeds[i]);
    var pause = scene._nrPauseItem = new cc.MenuItemFont(NR_T('Dừng'), function() { NR_pause(scene, !scene._nrPaused); }, scene);
    pause.setFontSize(18);
    pause.setPosition(R - 310, H - 22);
    menu.addChild(pause);
    var auto = new cc.LabelTTF(NR_T('Tự động'), 'Arial', 14);
    auto.setPosition(R - 10, H - 22);
    auto.setColor(cc.color(160, 230, 170));
    scene.addChild(auto, -1);
    paint();
}

// ---------------------------------------------------------------- hiệu ứng đang chịu
function NR_trackBuffs(scene) {
    scene._nrBuffs = {};
    scene._nrHits = [];
    var ED = EventDispatcher.shared();
    ED.addListener(BattleEvent.onBuffStart, function(key, tp, unit, skill) { try { NR_buffAdd(scene, unit, skill); } catch (e) { NR_reportError('buffAdd', e); } }, scene);
    ED.addListener(BattleEvent.onBuffEnd, function(key, tp, unit, skill) { try { NR_buffRemove(scene, unit, skill); } catch (e) { NR_reportError('buffRemove', e); } }, scene);
    scene.schedule(function() { try { NR_refreshIcons(scene); } catch (e) { NR_reportError('icons', e); } }, 0.1);
    // ứng dụng bị ẩn rồi hiện (kéo thông báo, trung tâm điều khiển, quay màn hình) mà engine không được tiếp tục thì trận đứng im: tự tiếp tục
    scene.schedule(function() {
        var bmx = BattleManager.shared();
        if (!bmx.isBattleInRunning || scene._nrPaused || scene._nrIntroing) { scene._nrLastTick = null; scene._nrStall = 0; return; }
        if (bmx._battlePausing) bmx.resumeProcess();
        if (!bmx._isRunning) bmx.scheduleUpdate();
        // nhịp engine không tăng suốt 2 giây dù không ai bấm dừng: dựng lại vòng cập nhật
        var tk = bmx._runningprocess;
        if (scene._nrLastTick === tk) {
            scene._nrStall = (scene._nrStall || 0) + 1;
            if (scene._nrStall >= 2) {
                scene._nrStall = 0;
                bmx._battlePausing = false;
                bmx._isRunning = true;
                bmx._lastBeat = Cache.getServerTime() - (bmx._battlePause || 0) - 100;
            }
        } else { scene._nrStall = 0; scene._nrLastTick = tk; }
    }, 1);
    // chạm biểu tượng để xem chi tiết
    var ov = scene._nrOverlay;
    cc.eventManager.addListener(cc.EventListener.create({
        event: cc.EventListener.TOUCH_ONE_BY_ONE,
        swallowTouches: false,
        onTouchBegan: function(touch) {
            if (scene._nrPop) return false;
            var p = scene.fightHudPanel.convertToNodeSpace(touch.getLocation());
            for (var i = 0; i < scene._nrHits.length; i++) {
                var h = scene._nrHits[i];
                if (p.x >= h.x - 8 && p.x <= h.x + h.w + 8 && p.y >= h.y - 8 && p.y <= h.y + h.h + 8) { scene._nrTap = h.id; return true; }
            }
            return false;
        },
        onTouchEnded: function() { if (scene._nrTap != null) { var id = scene._nrTap; scene._nrTap = null; NR_showPopup(scene, id); } }
    }), ov);
}

function NR_buffAdd(scene, unit, skill) {
    if (!unit || !skill || !skill.config) return;
    var list = scene._nrBuffs[unit.id] = scene._nrBuffs[unit.id] || [];
    for (var i = 0; i < list.length; i++) if (list[i].skill === skill) return;
    list.push({ skill: skill, from: skill.nrFrom || null });
    scene._nrDirty = true;
}

function NR_buffRemove(scene, unit, skill) {
    if (!unit || !skill) return;
    var list = scene._nrBuffs[unit.id];
    if (!list) return;
    for (var i = list.length - 1; i >= 0; i--) {
        if (list[i].skill === skill || (skill.config && list[i].skill.config && list[i].skill.config.id === skill.config.id)) list.splice(i, 1);
    }
    scene._nrDirty = true;
}

// danh sách hiệu ứng còn hiệu lực của một tướng, gộp theo loại
function NR_activeStatuses(scene, unitId) {
    var out = [], bt = BattleManager.shared().battleTime();
    var list = scene._nrBuffs[unitId] || [];
    for (var i = 0; i < list.length; i++) {
        var sk = list[i].skill, effs = sk.effects || [];
        for (var k = 0; k < effs.length; k++) {
            var e = effs[k];
            if (!e || !e.isactive || !e.buffStatus || NR_INSTANT[e.buffStatus]) continue;
            if (e.removePoint > 0 && e.removePoint < bt) continue;
            out.push({ status: e.buffStatus, val: e.buffEffVal, end: e.removePoint, skill: sk, from: list[i].from });
        }
    }
    return out;
}

// biểu tượng hiệu ứng đặt ngay trên avatar ở hai góc; tối đa NR_MAX_ICONS, phần dư ghi +n
function NR_refreshIcons(scene) {
    var panel = scene.fightHudPanel, av = scene._nrAv;
    if (!panel || !av) return;
    scene._nrHits = [];
    scene._nrIconNodes = scene._nrIconNodes || {};
    // lệnh ra chiêu tay của tướng đã gục thì bỏ, để không chặn lệnh của tướng khác (hàng chờ chỉ xử lý lệnh đầu)
    var cq = BattleManager.shared().clientSkillCastList;
    var nowT = Date.now();
    if (cq) for (var qi = cq.length - 1; qi >= 0; qi--) { var qa = av[cq[qi].unit_id]; if ((qa && qa.unit.getHp() <= 0) || (cq[qi]._nrT && nowT - cq[qi]._nrT > 3000)) cq.splice(qi, 1); }
    for (var id in av) {
        var info = av[id], node = scene._nrIconNodes[id];
        var dead = info.unit.getHp() <= 0;
        var st = dead ? [] : NR_activeStatuses(scene, Number(id));
        if (!st.length) { if (node) node.setVisible(false); continue; }
        var seen = {}, kinds = [];
        for (var s = 0; s < st.length; s++) if (!seen[st[s].status]) { seen[st[s].status] = 1; kinds.push(st[s]); }
        kinds.sort(function(a, b) { return (NR_DEBUFF[b.status] ? 1 : 0) - (NR_DEBUFF[a.status] ? 1 : 0); });
        var shown = Math.min(kinds.length, NR_MAX_ICONS), extra = kinds.length - shown;
        var sig = kinds.slice(0, shown).map(function(x) { return x.status + (x.val < 0 ? 'n' : 'p'); }).join(',') + '|' + extra;
        if (!node) { node = scene._nrIconNodes[id] = new cc.Node(); panel.addChild(node, 20); }
        if (node._sig !== sig) {
            node._sig = sig;
            node.removeAllChildren();
            for (var j = 0; j < shown; j++) {
                var def = NR_FX[kinds[j].status] || ['B', [130, 130, 140], NR_T('Hiệu ứng'), ''];
                var deb = NR_DEBUFF[kinds[j].status] || kinds[j].val < 0;
                var ring = new cc.LayerColor(deb ? cc.color(230, 70, 70, 255) : cc.color(240, 240, 240, 255), NR_ICON + 2, NR_ICON + 2);
                var fill = new cc.LayerColor(cc.color(def[1][0], def[1][1], def[1][2], 245), NR_ICON - 2, NR_ICON - 2);
                fill.setPosition(2, 2);
                ring.setPosition(j * (NR_ICON + 3), 0);
                ring.addChild(fill);
                var lab = NR_glyphLabel(def, kinds[j].status, NR_ICON - 6);
                lab.setPosition((NR_ICON + 2) / 2, (NR_ICON + 2) / 2);
                lab.enableStroke(cc.color(0, 0, 0), 1);
                ring.addChild(lab, 2);
                node.addChild(ring);
            }
            if (extra > 0) {
                var more = new cc.LabelTTF('+' + extra, 'Arial', 12);
                more.setPosition(shown * (NR_ICON + 3) + 8, (NR_ICON + 2) / 2);
                more.setColor(cc.color(255, 230, 150));
                more.enableStroke(cc.color(0, 0, 0), 2);
                node.addChild(more);
            }
            node._w = shown * (NR_ICON + 3) - 3 + (extra > 0 ? 18 : 0);
            node._h = NR_ICON + 2;
        }
        node.setVisible(true);
        var nx = info.right ? info.x + 64 - node._w : info.x, ny = info.y + 64;
        node.setPosition(nx, ny);
        scene._nrHits.push({ id: Number(id), x: nx, y: ny, w: node._w, h: node._h });
    }
}

// bảng giải thích hiệu ứng: trận vẫn chạy bình thường phía sau (tạm dừng giữa lúc ra chiêu dễ gây lỗi); bảng là ảnh chụp tại lúc mở
function NR_showPopup(scene, unitId) {
    if (scene._nrPop) return;
    var chars = scene._characterLayer.getAllCharacters(), ch = null;
    for (var i = 0; i < chars.length; i++) if (chars[i].data.id === unitId) ch = chars[i];
    if (!ch) return;
    var W = WINSIZE.width, H = WINSIZE.height, bt = BattleManager.shared().battleTime();
    var st = NR_activeStatuses(scene, unitId);
    var pop = scene._nrPop = new cc.LayerColor(cc.color(0, 0, 0, 120), W, H);
    var rows = [];
    var title = new cc.LabelTTF(NR_T('Hiệu ứng'), 'Arial', 18);
    var pw = 380, y = 0;
    var groups = [], gmap = {};
    for (var s = 0; s < st.length; s++) {
        var e = st[s], gk = e.status + (e.val < 0 ? 'n' : 'p');
        var g = gmap[gk];
        if (!g) { g = gmap[gk] = { status: e.status, count: 0, val: 0, left: 0, froms: [], skills: [] }; groups.push(g); }
        g.count++;
        g.val += e.val || 0;
        var lf = e.end > 0 ? Math.max(0, Math.ceil((e.end - bt) / 1000)) : 0;
        if (lf > g.left) g.left = lf;
        var fr = e.from || NR_T('nội tại');
        if (g.froms.indexOf(fr) < 0) g.froms.push(fr);
        var sn = (e.skill.config && (e.skill.config.name || e.skill.config.id)) || '?';
        if (g.skills.indexOf(sn) < 0) g.skills.push(sn);
    }
    groups.sort(function(a, b) { return (NR_DEBUFF[b.status] ? 1 : 0) - (NR_DEBUFF[a.status] ? 1 : 0); });
    title.setString(NR_T('Hiệu ứng của ') + ch.data.hero.config.name + ' (' + groups.length + NR_T(' loại)'));
    for (var q0 = 0; q0 < groups.length; q0++) {
        var gr = groups[q0], def = NR_FX[gr.status] || ['B', [130, 130, 140], NR_T('Hiệu ứng ') + gr.status, NR_T('Hiệu ứng của kỹ năng')];
        var text = def[2] + (gr.count > 1 ? '  x' + gr.count : '') + (gr.val ? '  ' + NR_fmtVal(gr.val) : '') + (gr.left > 0 && gr.left < 120 ? NR_T(' · còn ') + gr.left + NR_T(' giây') : '') +
            '\n' + def[3] + (gr.count > 1 ? NR_T(' (cộng dồn ') + gr.count + NR_T(' lần)') : '') +
            NR_T('\nTừ: ') + gr.froms.slice(0, 3).join(', ') + (gr.froms.length > 3 ? '…' : '') + NR_T(' · kỹ năng ') + gr.skills.slice(0, 2).join(', ') + (gr.skills.length > 2 ? '…' : '');
        var lab = new cc.LabelTTF(text, 'Arial', 15, cc.size(pw - 70, 0), cc.TEXT_ALIGNMENT_LEFT);
        rows.push({ lab: lab, def: def, status: gr.status, deb: NR_DEBUFF[gr.status] || gr.val < 0, h: Math.max(lab.getContentSize().height, NR_ICON) + 12 });
    }
    var total = 56;
    for (var r = 0; r < rows.length; r++) total += rows[r].h;
    var ph = Math.min(total, H - 40);
    var panel = new cc.LayerColor(cc.color(18, 26, 38, 248), pw, ph);
    panel.setPosition((W - pw) / 2, (H - ph) / 2);
    pop.addChild(panel);
    title.setPosition(pw / 2, ph - 26);
    title.setColor(cc.color(255, 221, 144));
    panel.addChild(title);
    y = ph - 52;
    for (var q = 0; q < rows.length; q++) {
        var row = rows[q];
        y -= row.h;
        if (y < 0) break;
        var rg = new cc.LayerColor(row.deb ? cc.color(230, 70, 70, 255) : cc.color(240, 240, 240, 255), NR_ICON + 2, NR_ICON + 2);
        rg.setPosition(16, y + row.h - NR_ICON - 8);
        var fl = new cc.LayerColor(cc.color(row.def[1][0], row.def[1][1], row.def[1][2], 245), NR_ICON - 2, NR_ICON - 2);
        fl.setPosition(2, 2);
        rg.addChild(fl);
        var gl = NR_glyphLabel(row.def, row.status, 15);
        gl.setPosition((NR_ICON + 2) / 2, (NR_ICON + 2) / 2);
        rg.addChild(gl, 2);
        panel.addChild(rg);
        row.lab.setAnchorPoint(cc.p(0, 1));
        row.lab.setPosition(52, y + row.h - 6);
        panel.addChild(row.lab);
    }
    var hint = new cc.LabelTTF(NR_T('Chạm bất kỳ đâu để đóng'), 'Arial', 12);
    hint.setPosition(pw / 2, 10);
    hint.setColor(cc.color(150, 160, 175));
    panel.addChild(hint);
    scene.addChild(pop, 100);
    cc.eventManager.addListener(cc.EventListener.create({
        event: cc.EventListener.TOUCH_ONE_BY_ONE,
        swallowTouches: true,
        onTouchBegan: function() { return true; },
        onTouchEnded: function() {
            cc.eventManager.removeListeners(pop);
            pop.removeFromParent(true);
            scene._nrPop = null;
        }
    }), pop);
}

// chiêu diện rộng: một hiệu ứng lớn phủ cả đội bị trúng, đặt ở giữa đội
function NR_aoeFilter(action, index) {
    try {
        var bm = BattleManager.shared().battleModle;
        if (!bm || !bm.nrForm || !action || !action.skill) return { aoe: false };
        var arng = action.skill.config.getValByKey('arng');
        if (!(arng == SKILLARNG_ALLENEMY || arng == SKILLARNG_AREAUNLOCK || arng == SKILLARNG_GROUNDAREA || arng == SKILLARNG_AREADISTANCE)) return { aoe: false };
        var mgr = BattleManager.shared(), key = action.actor.id + '_' + action.skill.config.id + '_' + index;
        mgr._nrAoeLast = mgr._nrAoeLast || {};
        var now = mgr.battleTime();
        if (mgr._nrAoeLast[key] != null && now - mgr._nrAoeLast[key] < 700) return { aoe: true, skip: true };
        mgr._nrAoeLast[key] = now;
        var grp = bm.defenceGroup.indexOf(action.target) >= 0 ? bm.defenceGroup : bm.attackGroup;
        var sx = 0, sy = 0, n = 0;
        for (var i = 0; i < grp.length; i++) {
            if (grp[i].getHp() <= 0) continue;
            var p = grp[i].getCurPosition();
            sx += p.x; sy += p.y; n++;
        }
        if (!n) return { aoe: false };
        return { aoe: true, skip: false, pos: cc.p(sx / n, sy / n) };
    } catch (e) { return { aoe: false }; }
}
