/**
 * Created with WebStorm.
 * User: A2XM
 * Date: 14-9-29
 * Time: 上午11:12
 */


var ReplayData = cc.Class.extend({
    modlestr:null,
    data:null,
    result:false,
    bm:null,
    ctor:function(battlemodel){
        this.data = new Object();
        this.bm = battlemodel;
        this.modlestr = BattleModle.getDataString(this.bm).join(",");
        // NR: trang phục từng đơn vị (id đơn vị -> mã skin, 0 = mặc định), cả 2 phía. Chuỗi bm nhị phân không có skin nên trước
        // đây xem lại video thì đối thủ trùng tướng hiện skin của người xem. Khoá "sk" nằm ngoài các mốc thời gian (như "d").
        try {
            var nrSk = {}, nrAll = (this.bm.attackGroup || []).concat(this.bm.defenceGroup || []);
            for (var nrI = 0; nrI < nrAll.length; nrI++) {
                var nrU = nrAll[nrI];
                if (nrU && nrU.hero) nrSk[String(nrU.id)] = Hero.nrSkinOf(nrU.hero) || 0;
            }
            this.data.sk = nrSk;
        } catch (e) {}
    },
    pushFrame:function(timepoint){
        if (BattleManager.shared().isCheck()){
            return;
        }

        if(this.data[timepoint.toString()]==undefined){
            this.data[timepoint.toString()] = new Object();
        }
        if(this.data[timepoint.toString()].p == undefined){
            this.data[timepoint.toString()].p = new Object();
        }
        var obj = this.data[timepoint.toString()];
        var unit = null;
        for(var i=0;i<this.bm.attackGroup.length;i++){
            unit = this.bm.attackGroup[i];
            var dir = this.getDir(unit);
            obj.p[unit.id.toString()] = [unit.movingToTarget?1:0,dir,Math.floor(unit.getHp()),unit.getPower(),unit.getCurPosition().x,unit.getCurPosition().y];
        }


        for(var i=0;i<this.bm.defenceGroup.length;i++){
            unit = this.bm.defenceGroup[i];
            var dir = this.getDir(unit);
            obj.p[unit.id.toString()] = [unit.movingToTarget?1:0,dir,Math.floor(unit.getHp()),unit.getPower(),unit.getCurPosition().x,unit.getCurPosition().y];
        }

        /**
         * 数据格式
         * 是否移动中,目标方向,血,蓝,位置x,位置y
         */
    },

    pushAction:function(timepoint,event,par){
        if (BattleManager.shared().isCheck()){
            return;
        }

        if(this.data[timepoint.toString()]==undefined){
            this.data[timepoint.toString()] = new Object();
        }

        if(this.data[timepoint.toString()].e == undefined){
            this.data[timepoint.toString()].e = new Array();
        }

        var obj = this.data[timepoint.toString()].e;
        var arr = new Array();
        arr.push(event);

        switch (event){
            case BattleEvent.onBuffEnd:
                arr.push(par[1].id);
                arr.push(par[2].config.id);
                arr.push(par[2].effects[0].buffStatus);
                arr.push(par[2].effects[1].buffStatus);
                arr.push(par[2].effects[2].buffStatus);
                break;
            case BattleEvent.onRevie:
                arr.push(par[1].id);
                break;
            case BattleEvent.onHurt:
                arr.push(par[1].id);
                arr.push(par[2].breakcast?1:0);     //battleAction
                arr.push(par[2].target.id);
                arr.push(par[2].target.getCurPosition().x);
                arr.push(par[2].target.getCurPosition().y);
                arr.push(par[2].skill.config.id);
                arr.push(par[2].skill.effects[0].physicDmg);
                arr.push(par[2].skill.effects[0].magicDmg);
                arr.push(par[2].skill.effects[0].heal);
                arr.push(par[2].skill.effects[0].isCritHit);
                arr.push(par[2].skill.effects[1].physicDmg);
                arr.push(par[2].skill.effects[1].magicDmg);
                arr.push(par[2].skill.effects[1].heal);
                arr.push(par[2].skill.effects[1].isCritHit);
                arr.push(par[2].skill.effects[2].physicDmg);
                arr.push(par[2].skill.effects[2].magicDmg);
                arr.push(par[2].skill.effects[2].heal);
                arr.push(par[2].skill.effects[2].isCritHit);
                break;
            case BattleEvent.onImmunityEvent:
            case BattleEvent.onHeal:
            case BattleEvent.onPowerUp:
            case BattleEvent.onDamageUp:
                arr.push(par[1].id);
                arr.push(par[2]);
                break;
            case BattleEvent.onCast:
                arr.push(par[1].id);
                arr.push(par[1].isMonster?1:0);
                arr.push(par[2].skill.config.id);
                arr.push(par[2].target.id);
                arr.push(par[2].target.getCurPosition().x);
                arr.push(par[2].target.getCurPosition().y);
                if(par[2].appendTargets){
                    arr.push(par[2].appendTargets.length);
                    for(var i=0;i<par[2].appendTargets.length;i++){
                        arr.push(par[2].appendTargets[i].id);
                        arr.push(par[2].appendTargets[i].getCurPosition().x);
                        arr.push(par[2].appendTargets[i].getCurPosition().y);
                    }
                }else{
                    arr.push(0);
                }
                break;
            case BattleEvent.onSkillGuild:
                arr.push(par[1].id);
                arr.push(par[2].config.id);
                break;
            case BattleEvent.onActionWillJump:
                arr.push(par[1].id);
                arr.push(par[2].skill.config.id);
                arr.push(par[2].target.id);
                arr.push(par[3]);
                break;
            case BattleEvent.onPush:
            case BattleEvent.onDrag:
                arr.push(par[1].id);
                arr.push(par[2].x);
                arr.push(par[2].y);
                break;
            case BattleEvent.onPushFly:
                arr.push(par[1].id);
                arr.push(par[2].x);
                arr.push(par[2].y);
                break;
            case BattleEvent.onNewUnitJoin:
                arr.push(par[1].id);
                arr.push(par[2].id);
                arr.push(par[3].hero.config.id);
                arr.push(par[3].hero.quality.quality);
                arr.push(par[3].hero.level);
                arr.push(par[3].id);
                arr.push(par[3].getCurPosition().x);
                arr.push(par[3].getCurPosition().y);
                arr.push(par[3].getHp());
                arr.push(par[3].getMaxHp());
                arr.push(par[3].hero.has_awake?1:0);
                break;
            case BattleEvent.onPretendDead:
            case BattleEvent.onBreakCast:
                arr.push(par[1].id);
                break;
            case BattleEvent.killCalledUnit:
                arr.push(par[0].id);
                break;
            case BattleEvent.onBuffStart:
                arr.push(par[1].id);
                arr.push(par[2].config.id);
                arr.push(par[2].effects[0].buffStatus);
                arr.push(par[2].effects[1].buffStatus);
                arr.push(par[2].effects[2].buffStatus);
                arr.push(par[2].effects[0].buffEffVal);
                arr.push(par[2].effects[1].buffEffVal);
                arr.push(par[2].effects[2].buffEffVal);
                break;
            case BattleEvent.onSkillGuildEnd:
                arr.push(par[1].id);
                break;


        }

        obj.push(arr);
    },

    getDir:function(unit){
        var dir = 0;
        if(unit.movingToTarget){
            if(unit.idea && unit.idea.target){
                var t = unit.idea.target;
                if(t.id==-1){
                    t = unit.nearlyEnemy(this.bm,false,false);
                    if(t==null){
                        t = unit.getAliveEnemy(this.bm,false,false)[0];
                    }
                }
                if(t && t.getCurPosition().x > unit.getCurPosition().x){
                    dir = 1;
                }else if(t && t.getCurPosition().x < unit.getCurPosition().x){
                    dir = -1;
                }
                if(t == unit && !BattleAI.shared().isAgUnit(this.bm,unit)){
                    dir = -1;
                }
            }
        }
        return dir;
    },


    recDmgTotal:function(){
        this.data.d = new Object();
        this.data.nrs = new Object();   // id -> [máu hồi, chịu đòn]
        var allu = this.bm.attackGroupBackup.concat(this.bm.defenceGroupBackup);
        for(var i=0;i<allu.length;i++){
            var u = allu[i];
            this.data.d[u.id.toString()] = u.dmgTotal;
            this.data.nrs[u.id.toString()] = [Math.round(u.healTotal), Math.round(u.takenTotal)];
        }
        this.data.result = this.bm.result;
    },

    getStringFromData:function()
    {
        this.data.bm = this.modlestr;
        return JSON.stringify(this.data);
    },

    getStringFromDataWithZip:function()
    {
        var s = this.getStringFromData();
        s = pako.deflate(s, { to : "string" });
        return s;
    }
});
