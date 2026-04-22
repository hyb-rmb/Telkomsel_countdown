(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.BG_Images = function() {
	this.initialize(img.BG_Images);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,640,960);


(lib.counter = function() {
	this.initialize(img.counter);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,525,148);


(lib.footer = function() {
	this.initialize(img.footer);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,453,34);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,201,67);


(lib.txt01 = function() {
	this.initialize(img.txt01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,352,70);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.txt = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.txt01();
	this.instance.setTransform(-82.15,-16.35,0.4669,0.4669);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt, new cjs.Rectangle(-82.1,-16.3,164.3,32.7), null);


(lib.stageBtn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("A6KeZMAAAg8xMA0VAAAMAAAA8xg");
	this.shape.setTransform(-0.5,53.475);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stageBtn, new cjs.Rectangle(-168,-141,335,389), null);


(lib.mc_titik = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text(":", "bold 48px 'Poppins ExtraBold'", "#FFFFFF");
	this.text.textAlign = "center";
	this.text.lineHeight = 87;
	this.text.lineWidth = 100;
	this.text.parent = this;
	this.text.setTransform(0,-42.3);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_titik, new cjs.Rectangle(-52,-44.3,104,88.6), null);


(lib.logo_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.logo();
	this.instance.setTransform(-667,-223,6.6363,6.6363);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-667,-223,1333.9,444.7);


(lib.img_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BG_Images();
	this.instance.setTransform(-208,-311,0.6479,0.6479);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.img_1, new cjs.Rectangle(-208,-311,414.7,622), null);


(lib.counter_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.counter();
	this.instance.setTransform(-149.3,-33.4,0.5062,0.5062);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.counter_1, new cjs.Rectangle(-149.3,-33.4,265.8,74.9), null);


(lib.titik = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_titik();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({alpha:0},4).to({alpha:1},4).wait(21));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-52,-44.3,104,88.6);


// stage content:
(lib.Telkomsel_Countdown = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [19,39,99];
	// timeline functions:
	this.frame_19 = function() {
		// Target waktu: 27 May 2026, jam 00:00 WIB
		const targetDate = new Date("May 27, 2026 00:00:00 GMT+0700").getTime();
		
		const root = this;
		
		function updateCountdown() {
		    const now = new Date().getTime();
		    const distance = targetDate - now;
		
		    if (distance <= 0) {
		        root.count_day.text = "00";
		        root.count_hour.text = "00";
		        root.count_min.text = "00";
		        clearInterval(countdownInterval);
		        return;
		    }
		
		    // Hitung hari, jam, menit
		    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
		    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
		
		    // Format 2 digit
		    const d = String(days).padStart(2, "0");
		    const h = String(hours).padStart(2, "0");
		    const m = String(minutes).padStart(2, "0");
		
		    // Update masing-masing placeholder
		    root.count_day.text = d;
		    root.count_hour.text = h;
		    root.count_min.text = m;
		}
		
		// Update tiap 1 detik
		const countdownInterval = setInterval(updateCountdown, 1000);
		updateCountdown();
		
		root.count_day.font = "800 48px 'Poppins'";
		root.count_hour.font = "800 48px 'Poppins'";
		root.count_min.font = "800 48px 'Poppins'";
	}
	this.frame_39 = function() {
		this.link01.alpha = 0.05;
		// Invisible stage button (opens URL)
		this.link01.addEventListener("click", function() {
		    setTimeout(function() {  //Bypass popup blockers
		        window.open("https://www.telkomsel.com/roaming", "_blank");
		    }, 100);
		}.bind(this));
	}
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(20).call(this.frame_39).wait(60).call(this.frame_99).wait(1));

	// Layer_9
	this.instance = new lib.footer();
	this.instance.setTransform(14,454,0.4823,0.4823);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(100));

	// Layer_10
	this.link01 = new lib.stageBtn();
	this.link01.name = "link01";
	this.link01.setTransform(160.7,173.95,0.9552,1.2353,0,0,0,0.2,0.1);
	this.link01._off = true;

	this.timeline.addTween(cjs.Tween.get(this.link01).wait(39).to({_off:false},0).wait(61));

	// Layer_5
	this.instance_1 = new lib.titik();
	this.instance_1.setTransform(208.4,359.15,0.4634,0.4634);

	this.instance_2 = new lib.titik();
	this.instance_2.setTransform(111.45,359.15,0.4634,0.4634);

	this.count_min = new cjs.Text("00", "bold 48px 'Poppins ExtraBold'", "#FFFFFF");
	this.count_min.name = "count_min";
	this.count_min.textAlign = "center";
	this.count_min.lineHeight = 87;
	this.count_min.lineWidth = 103;
	this.count_min.parent = this;
	this.count_min.setTransform(256.05,330.3);

	this.count_hour = new cjs.Text("00", "bold 48px 'Poppins ExtraBold'", "#FFFFFF");
	this.count_hour.name = "count_hour";
	this.count_hour.textAlign = "center";
	this.count_hour.lineHeight = 87;
	this.count_hour.lineWidth = 103;
	this.count_hour.parent = this;
	this.count_hour.setTransform(160,330.3);

	this.count_day = new cjs.Text("00", "bold 48px 'Poppins ExtraBold'", "#FFFFFF");
	this.count_day.name = "count_day";
	this.count_day.textAlign = "center";
	this.count_day.lineHeight = 87;
	this.count_day.lineWidth = 103;
	this.count_day.parent = this;
	this.count_day.setTransform(63.7,330.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.count_day},{t:this.count_hour},{t:this.count_min},{t:this.instance_2},{t:this.instance_1}]},29).wait(71));

	// Layer_2
	this.instance_3 = new lib.counter_1();
	this.instance_3.setTransform(175.65,364.8,0.9518,0.9518);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(14).to({_off:false},0).to({scaleX:1,scaleY:1,x:176.45,y:354.4,alpha:1},15).wait(71));

	// Layer_4
	this.instance_4 = new lib.txt();
	this.instance_4.setTransform(160.15,420.35,0.8242,0.8242);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({scaleX:1,scaleY:1,y:422.95,alpha:1},15).wait(66));

	// Layer_6
	this.instance_5 = new lib.logo_1("synched",0);
	this.instance_5.setTransform(357.75,25,0.047,0.047);
	this.instance_5.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleX:0.0539,scaleY:0.0539,x:272.85,alpha:1},14).wait(86));

	// Layer_1
	this.instance_6 = new lib.img_1();
	this.instance_6.setTransform(160.55,240,0.7726,0.7726);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(100));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(159.9,239.6,229.20000000000002,240.70000000000002);
// library properties:
lib.properties = {
	id: '0D555FD7FAB00042B7C9FBA62E0C405F',
	width: 320,
	height: 480,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/BG_Images.jpg", id:"BG_Images"},
		{src:"images/counter.png", id:"counter"},
		{src:"images/footer.png", id:"footer"},
		{src:"images/logo.png", id:"logo"},
		{src:"images/txt01.png", id:"txt01"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['0D555FD7FAB00042B7C9FBA62E0C405F'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;