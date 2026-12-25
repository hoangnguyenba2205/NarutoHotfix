/**
 * Created with WebStorm.
 * User: A2XM
 * Date: 14-8-20
 * Time: 上午9:33
 */

var AssetsManagerLoaderScene = cc.Sprite.extend({
    _am: null,
    _progress: null,
    _percent: 0,
    _percentByFile: 0,
    __failCount: null,
    _progressBar: null,
    _failedPanel: null,
    _hasCheckUpdated: null,

    ctor: function() {
        this._super();
        this.__failCount = 0;
        this._hasCheckUpdated = false;

        this._progress = NumUnit.initLabel(cc.winSize.width / 2, 165, this, 24, LANSTR.checkversion, cc.color.BLACK);
        var progressBarBg = NumUnit.initImage(this._progress.x, this._progress.y - 50, "#progress_bar_bg.png", this);
        this._progressBar = new cc.ProgressTimer(cc.Sprite.create("#progress_bar.png"));
        this._progressBar.setType(cc.ProgressTimer.TYPE_BAR);
        this._progressBar.midPoint = cc.p(0, 0.5);
        this._progressBar.barChangeRate = cc.p(1, 0);
        this._progressBar.x = progressBarBg.x;
        this._progressBar.y = progressBarBg.y;
        this.addChild(this._progressBar);
    },

    onEnter: function() {
        this._super();
        if (cc.sys.isNative) languageWritablePath = jsb.fileUtils.getWritablePath() + "res_" + languagePack + "/";
        this.nrHotUpdate();
    },

    /**
     * Cập nhật nóng (patch_assets trong offline/patch_ipa.py chép đoạn này đè lên nrHotUpdate của AssetsManager.js).
     * 1. Link chính: packageUrl trong res/project.manifest (raw.githubusercontent). Tải vào <writable>/nrhot/ rồi khởi động lại.
     * 2. Link chính lỗi (kể cả hỏng giữa chừng) hoặc im 8 giây: tải lại từ jsDelivr, thư mục <nhánh>-alt do hot_release.py ghi.
     *    main.js chỉ nhận nrhot/ khi packageUrl giống bản đóng gói, nên bản dự phòng tải vào nrhot_alt/ rồi mới dời sang nrhot/.
     * 3. Cả hai đều hỏng: hiện "Chưa cập nhật được" rồi vào game bằng bản đang có. Không bao giờ chặn người chơi.
     */
    nrHotUpdate: function() {
        if (!cc.sys.isNative || typeof jsb.AssetsManager === "undefined" || !jsb.fileUtils.isFileExist("res/project.manifest")) {
            this.loadGame();
            return;
        }
        var moved = false;
        try { moved = this.nrAltCommit(); } catch (e) { cc.log("nrhot_alt: " + e); }
        if (moved) this.nrRestart(); // lần trước tắt game giữa lúc dời file
        else this.nrHotTry(false);
    },

    nrRestart: function() {
        this._progress.string = languagePack === "vn" ? "Cập nhật xong, đang khởi động lại..." : LANSTR.versionupdated;
        this.scheduleOnce(function() { cc.game.restart(); }, 0.3);
    },

    nrPkgManifest: function() {
        return JSON.parse(jsb.fileUtils.getStringFromFile("res/project.manifest"));
    },

    /** Manifest của bản đang chạy: bản đã tải (nếu main.js đang dùng) hoặc bản đóng gói. */
    nrCurManifest: function() {
        var f = jsb.fileUtils.getWritablePath() + "nrhot/project.manifest";
        if (typeof NR_HOT_DIR !== "undefined" && NR_HOT_DIR && jsb.fileUtils.isFileExist(f)) return JSON.parse(jsb.fileUtils.getStringFromFile(f));
        return this.nrPkgManifest();
    },

    nrHotTry: function(alt) {
        var self = this, done = false, started = false, found = false, retry = 0, listener = null, am = null, cur = null;
        var vi = languagePack === "vn";
        var txtUpdating = vi ? "Đang cập nhật " : LANSTR.updatedownloading + " ";
        var E = jsb.EventAssetsManager;
        var code = function(name, n) { return (E && E[name] !== undefined) ? E[name] : n; };
        // Nhả AssetsManagerEx ở khung hình sau: C++ còn ghi vào nó sau khi phát sự kiện, nhả ngay là hỏng bộ nhớ (thử bằng tools/hot_sim.js)
        var close = function() {
            if (done) return false;
            done = true;
            if (listener) cc.eventManager.removeListener(listener);
            var old = am;
            am = null;
            if (old) setTimeout(function() { old.release(); }, 0);
            return true;
        };
        var play = function() { if (close()) self.loadGame(); };
        var fail = function() {
            if (!close()) return;
            if (found) self._nrMissed = true;
            if (alt) { self.nrHotFailed(); return; }
            setTimeout(function() { self.nrHotTry(true); }, 0);
        };
        try {
            this._progressBar.setPercentage(0);
            if (alt) {
                this._progress.string = vi ? "Link chính đang lỗi, thử link dự phòng..." : LANSTR.checkversion;
                cur = this.nrCurManifest();
                var local = this.nrAltPrepare(cur);
                if (!local) { fail(); return; }
                am = new jsb.AssetsManager(local, jsb.fileUtils.getWritablePath() + "nrhot_alt/");
            } else {
                this._progress.string = vi ? "Đang kiểm tra phiên bản..." : LANSTR.checkversion;
                am = new jsb.AssetsManager("res/project.manifest", jsb.fileUtils.getWritablePath() + "nrhot/");
            }
            am.retain();
            if (!am.getLocalManifest().isLoaded()) { fail(); return; }
            listener = new jsb.EventListenerAssetsManager(am, function(event) {
                if (done) return;
                switch (event.getEventCode()) {
                    case code("NEW_VERSION_FOUND", 3):
                        started = found = true;
                        self._progress.string = txtUpdating + "0%";
                        break;
                    case code("UPDATE_PROGRESSION", 5):
                        started = true;
                        if (!found) break; // tải version.manifest cũng phát sự kiện này
                        var p = event.getPercentByFile ? event.getPercentByFile() : event.getPercent();
                        if (!(p >= 0)) p = 0;
                        self._progressBar.setPercentage(p);
                        self._progress.string = txtUpdating + Math.floor(p) + "%";
                        break;
                    case code("ALREADY_UP_TO_DATE", 4):
                        // link chính vừa báo có bản mới mà link dự phòng chưa có: vẫn là chưa cập nhật được
                        if (alt && self._nrMissed) fail();
                        else play();
                        break;
                    case code("UPDATE_FINISHED", 8):
                        if (!alt) { if (close()) self.nrRestart(); break; }
                        // Đợi C++ chạy xong hàm phát sự kiện rồi mới dời file
                        setTimeout(function() {
                            var ok = false;
                            try { ok = self.nrAltReady(cur) && self.nrAltCommit(); } catch (e) { cc.log("nrhot_alt: " + e); }
                            if (!ok) fail();
                            else if (close()) self.nrRestart();
                        }, 0);
                        break;
                    case code("UPDATE_FAILED", 9):
                        if (retry++ < 2 && am) am.downloadFailedAssets();
                        else fail();
                        break;
                    case code("ERROR_NO_LOCAL_MANIFEST", 0):
                    case code("ERROR_DOWNLOAD_MANIFEST", 1):
                    case code("ERROR_PARSE_MANIFEST", 2):
                    case code("ERROR_DECOMPRESS", 10):
                        fail();
                        break;
                }
            });
            cc.eventManager.addListener(listener, 1);
            am.update();
            this.scheduleOnce(function() { if (!started) fail(); }, alt ? 12 : 8);
        } catch (e) {
            cc.log("nrhot: " + e);
            fail();
        }
    },

    nrHotFailed: function() {
        var ver = "";
        try { ver = this.nrCurManifest().version; } catch (e) { cc.log("nrhot: " + e); }
        this._progress.string = languagePack === "vn" ? "Chưa cập nhật được, đang chơi bản " + ver : LANSTR.versionDownloadFailed;
        this.scheduleOnce(function() { this.loadGame(); }, 1.5);
    },

    /** Dọn thư mục tạm, ghi manifest "bản đang có" trỏ sang jsDelivr. Trả đường dẫn manifest đó, null nếu không có link dự phòng. */
    nrAltPrepare: function(cur) {
        var fu = jsb.fileUtils, w = fu.getWritablePath();
        var m = /^https:\/\/raw\.githubusercontent\.com\/([^\/]+)\/([^\/]+)\/([^\/]+)\/(.+)\/$/.exec(this.nrPkgManifest().packageUrl);
        if (!m) return null;
        var url = "https://cdn.jsdelivr.net/gh/" + m[1] + "/" + m[2] + "@" + m[3] + "/" + m[4] + "-alt/";
        // jsDelivr cho máy giữ file của nhánh tới 7 ngày: thêm ?t= để iOS không lấy bản trong bộ nhớ đệm
        var t = "?t=" + new Date().getTime();
        fu.removeDirectory(w + "nrhot_alt/");
        fu.removeDirectory(w + "nrhot_alt_temp/");
        fu.createDirectory(w + "nrhot_alt_local/");
        var file = w + "nrhot_alt_local/local.manifest";
        var ok = fu.writeStringToFile(JSON.stringify({
            packageUrl: url, remoteManifestUrl: url + "project.manifest" + t, remoteVersionUrl: url + "version.manifest" + t,
            version: cur.version, engineVersion: cur.engineVersion, assets: cur.assets, searchPaths: []
        }), file);
        return ok ? file : null;
    },

    /** Tải xong từ link dự phòng: đủ file, đúng dung lượng thì ghi commit.json (từ đây việc dời file làm lại được nếu bị tắt ngang). */
    nrAltReady: function(cur) {
        var fu = jsb.fileUtils, alt = fu.getWritablePath() + "nrhot_alt/";
        var man = JSON.parse(fu.getStringFromFile(alt + "project.manifest")), files = [];
        for (var k in man.assets) {
            var a = man.assets[k], c = cur.assets[k];
            if (c && c.md5 === a.md5) continue;
            if (!fu.isFileExist(alt + k) || (a.size > 0 && fu.getFileSize(alt + k) !== a.size)) {
                cc.log("nrhot_alt: file hỏng " + k);
                return false;
            }
            files.push(k);
        }
        fu.writeStringToFile(JSON.stringify({ base: cur.version, version: man.version, files: files }), alt + "commit.tmp");
        return fu.renameFile(alt + "commit.tmp", alt + "commit.json");
    },

    /** Dời nrhot_alt/ sang nrhot/, ghi manifest sau cùng. Trả true nếu nrhot/ đã đổi (phải khởi động lại). */
    nrAltCommit: function() {
        var fu = jsb.fileUtils, w = fu.getWritablePath(), alt = w + "nrhot_alt/", hot = w + "nrhot/";
        if (!fu.isFileExist(alt + "commit.json")) return false;
        var info, pkg;
        try {
            info = JSON.parse(fu.getStringFromFile(alt + "commit.json"));
            pkg = this.nrPkgManifest();
            // Đã dời xong từ trước, hoặc bản đang chạy đã khác (vừa cài IPA mới): bỏ
            if (this.nrCurManifest().version !== info.base) {
                if (typeof NR_HOT_DIR === "undefined" || !NR_HOT_DIR) fu.removeDirectory(hot); // không dùng tới, có thể còn file dời dở
                fu.removeDirectory(alt);
                return false;
            }
            for (var i = 0; i < info.files.length; i++) {
                var src = alt + info.files[i], dst = hot + info.files[i];
                if (fu.isFileExist(src)) {
                    fu.createDirectory(dst.replace(/[^\/]*$/, ""));
                    if (fu.isFileExist(dst)) fu.removeFile(dst);
                    fu.renameFile(src, dst);
                }
                if (!fu.isFileExist(dst)) throw "không dời được " + info.files[i];
            }
            var man = JSON.parse(fu.getStringFromFile(alt + "project.manifest"));
            man.packageUrl = pkg.packageUrl;
            man.remoteManifestUrl = pkg.remoteManifestUrl;
            man.remoteVersionUrl = pkg.remoteVersionUrl;
            fu.createDirectory(hot);
            fu.writeStringToFile(JSON.stringify(man), hot + "project.manifest.tmp");
            if (!fu.renameFile(hot + "project.manifest.tmp", hot + "project.manifest")) throw "không ghi được manifest";
        } catch (e) {
            // nrhot/ có thể lẫn file mới và cũ: bỏ hẳn, chạy bản đóng gói (save nằm ở nrdata/, không đụng tới)
            cc.log("nrhot_alt: " + e);
            fu.removeDirectory(hot);
            fu.removeDirectory(alt);
            return true;
        }
        fu.removeDirectory(alt);
        fu.purgeCachedEntries();
        return true;
    },

    /**
     * 创建新的assetsManager
     */
    createNewAssetsManager: function() {
        // android: /data/data/packageName/files/
        var storagePath = null;
        storagePath = (jsb.fileUtils ? jsb.fileUtils.getWritablePath() : "./");

        storagePath = storagePath + "res_" + languagePack + "/"

        cc.log("============= storagePath == " + storagePath)

        languageWritablePath = storagePath

        var path = this.createHotFile()
        cc.log("local manifest path:" + path)
        this._am = new jsb.AssetsManager(path, storagePath);

        this._am.retain();

        if (!this._am.getLocalManifest().isLoaded())
        {
            cc.log("Fail to update assets, step skipped.");
            this.loadGame();
            return;
        }

        var that = this;
        var listener = new jsb.EventListenerAssetsManager(this._am, function(event) {
            switch (event.getEventCode())
            {
                case jsb.EventAssetsManager.ERROR_NO_LOCAL_MANIFEST:
                    cc.log("No local manifest file found, skip assets update.");
                    that._progress.string = LANSTR.versionDownloadFailed;
                    var errorcode = event.getCURLECode();
                    that.scheduleOnce(function() {
                        that.updateFailed(errorcode);
                    }, 0.5);
                    break;
                case jsb.EventAssetsManager.UPDATE_PROGRESSION:
                    that._percent = event.getPercent();
                    //                        that._percentByFile = event.getPercentByFile();
                    cc.log(Math.floor(that._percent) + "%");
                    break;
                case jsb.EventAssetsManager.ERROR_DOWNLOAD_MANIFEST:
                case jsb.EventAssetsManager.ERROR_PARSE_MANIFEST:
                    cc.log("Fail to download manifest file, update skipped.");
                    var errorcode = event.getCURLECode();
                    that._progress.setString(LANSTR.versionDownloadFailed);
                    that.scheduleOnce(function() {
                        that.updateFailed(errorcode);
                    }, 0.5);
                    //                    that.scheduleOnce(that.loadGame,.5);
                    break;
                case jsb.EventAssetsManager.ALREADY_UP_TO_DATE:
                    var version = that._am.getLocalManifest().getVersion();
                    that.unschedule(that.updateProgress);
                    that._progressBar.percentage = 100;
                    that._progress.setString(LANSTR.lastversion);
                    cc.log(" Already Lastest version.【" + version + "】");
                    that.scheduleOnce(that.loadGame, .5);
                    break;
                case jsb.EventAssetsManager.UPDATE_FINISHED:
                    that.unschedule(that.updateProgress);
                    that._progress.setString(LANSTR.versionupdated);
                    that._progressBar.percentage = 100;
                    cc.log("Update finished.");
                    that.scheduleOnce(that.reloadJsEnterGame, .5);
                    break;
                case jsb.EventAssetsManager.UPDATE_FAILED:
                    cc.log("Update failed. " + event.getMessage());

                    that.__failCount++;
                    if (that.__failCount < 5)
                    {
                        that.unschedule(that.updateProgress);
                        that._progress.setString(cc.formatStr(LANSTR.downloadFailedRetry, that.__failCount));
                        that.scheduleOnce(function() {
                            this.schedule(this.updateProgress);
                            this._am.downloadFailedAssets();
                        }, 2);
                    }
                    else
                    {
                        cc.log("Reach maximum fail count, exit update process");
                        that.__failCount = 0;
                        that.unschedule(that.updateProgress);
                        that.updateFailed();
                        return;
                    }
                    break;
                case jsb.EventAssetsManager.ERROR_UPDATING:
                    cc.log("下载文件" + event.getAssetId() + "失败！");
                    var errorCode = event.getCURLECode();
                    that._progress.string = LANSTR.downloadFileFailed + "(errorcode:" + errorCode + ")";
                    break;
                case jsb.EventAssetsManager.ERROR_DECOMPRESS:
                    cc.log(event.getMessage());
                    var errorcode = event.getCURLECode();
                    that.scheduleOnce(function() {
                        that.updateFailed(errorcode);
                    }, 0.5);
                    break;
                case jsb.EventAssetsManager.NEW_VERSION_FOUND:
                    if (!that._hasCheckUpdated)
                    {
                        that.checkNet();
                        that._hasCheckUpdated = true;
                    }
                    break;
                default:
                    break;
            }
        });

        cc.eventManager.addListener(listener, this);
    },

    createHotFile: function() {
        var writablePath = jsb.fileUtils.getWritablePath();
        writablePath += "res_" + languagePack + "/"
        var fileName = languagePack + "_project.manifest";
        var fullPath = writablePath + fileName;
        var urlRoot = Cache.defaultHotfix + "static/hotfix/" + languagePack + "/"

        var manifest = jsb.fileUtils.getStringFromFile("res/project.manifest");
        var manifestData = JSON.parse(manifest)
        cc.log("热更本地文件已加载完毕：" + manifestData.version);

        if (!jsb.fileUtils.isFileExist(fullPath))
        {
            // 文件不存在
            manifestData.packageUrl = urlRoot;
            manifestData.remoteManifestUrl = urlRoot + "project.manifest";
            manifestData.remoteVersionUrl = urlRoot + "version.manifest";
            jsb.fileUtils.createDirectory(writablePath);
            jsb.fileUtils.writeStringToFile(JSON.stringify(manifestData), fullPath);
            cc.log("==> Create path:" + fullPath)
        }

        return fullPath;
    },

    /**
     * 更新失败
     */
    updateFailed: function(errorMsg) {
        if (this._failedPanel) return;
        this._failedPanel = NumUnit.confirm(errorMsg ? LANSTR.hotUpdateFailed + "(errorcode:" + errorMsg + ")" : LANSTR.hotUpdateFailed, function() {
            cc.director.end();
        }, false);
    },

    /**
     * 重新加载js文件登录游戏
     */
    reloadJsEnterGame: function() {
        Loading.add();

        SdkManager.instance().logout()
        cc.game.restart()
    },

    /**
     * 清理加载过的js
     */
    cleanCachedScript: function() {
        cc.log("清理加载的js文件!");
        var cleans = ["src/Files.js"].concat(jsFiles);
        for (var i in cleans)
        {
            cc.sys.cleanScript(cleans[i]);
        }
        cc.sys.garbageCollect();
    },

    /**
     * 进入游戏
     */
    loadGame: function() {
        cc.log("进入游戏！");
        this.cleanCachedScript();
        cc.loader.loadJs(["src/Files.js"], function(err) {
            cc.loader.loadJs(jsFiles, function(err) {
                Loading.remove();
                Game.start();
            });
        });
    },

    updateProgress: function(dt) {
        this._progressBar.percentage = this._percent;
        this._progress.string = LANSTR.updatedownloading + Math.floor(this._percent) + "%";
    },

    onExit: function() {
        cc.log("AssetsManager::onExit");
        cc.eventManager.removeListeners(this);
        //        this._am.release();
        this._super();
    },

    /**
     * 检查wifi状态
     */
    checkNet: function() {
        var self = this;
        var remoteVersion = self._am.getRemoteManifest().getVersion();
        self._progress.string = cc.formatStr(LANSTR.getNewRemoteVersion, remoteVersion);
        var onUpdate = function() {
            cc.log("正在执行更新...");
            self.schedule(self.updateProgress);
            self._am.update();
        };
        if (!this.inWifi())
        {
            NumUnit.confirm(LANSTR.using3G + LANSTR.continuedownload, onUpdate, true, function() {
                cc.director.end();
            });
        } else
        {
            this.scheduleOnce(onUpdate, 2);
        }
    },

    inWifi: function() {

        var rtn = false;
        if (cc.sys.isNative && cc.sys.os == cc.sys.OS_ANDROID)
        {
            rtn = (jsb.reflection.callStaticMethod(Cache.NATIVA_CLALL_CLASS, "IsWifiConnected", "()I") > 0);
        }

        if (cc.sys.isNative && cc.sys.os == cc.sys.OS_IOS)
        {
            var ret = jsb.reflection.callStaticMethod("RootViewController", "isInWifi");
            rtn = (ret == 1);
        }

        cc.sys.dump();
        return rtn;
    }
});
