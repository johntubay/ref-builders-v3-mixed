/* REF Builders | motion.js  (Version 3 only, loaded after site.js)
   The Pruneyard Cabinets motion set: Lenis smooth scrolling, the hero video
   zooming in on load and then shrinking into a framed panel as you scroll,
   the inner-page photo uncovering from the bottom, process cards that stack
   and step back, and footer links that rise in. Headings (blur-in), eyebrow
   rules, fade-ups and image wipes are CSS in mixed.css, triggered by the
   "in" class that site.js already adds. No tilt and no hover zoom (banned).
   Needs GSAP 3.12.5 + ScrollTrigger and Lenis 1.1.13; without them the site
   still works with the CSS reveals only. */
(function(){
  "use strict";
  var d=document, w=window;
  if(w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s));};
  var G=!!(w.gsap&&w.ScrollTrigger);

  /* smooth scroll */
  var lenis=null;
  if(w.Lenis){
    lenis=new Lenis({duration:1.2,smoothWheel:true});
    if(G){ lenis.on("scroll",ScrollTrigger.update); gsap.ticker.add(function(t){lenis.raf(t*1000);}); gsap.ticker.lagSmoothing(0); }
    else { (function raf(t){lenis.raf(t);requestAnimationFrame(raf);})(0); }
    /* pause while the mobile menu is open */
    new MutationObserver(function(){ (d.body.classList.contains("menu-open")||d.body.classList.contains("lb-open"))?lenis.stop():lenis.start(); })
      .observe(d.body,{attributes:true,attributeFilter:["class"]});
    /* same-page anchors glide instead of jumping */
    $$('a[href^="#"]').forEach(function(a){
      a.addEventListener("click",function(e){
        var id=a.getAttribute("href"); if(id.length<2) return;
        var t=d.querySelector(id); if(!t) return;
        e.preventDefault(); lenis.scrollTo(t,{offset:-90});
      });
    });
  }
  if(!G) return;
  d.documentElement.classList.add("js-motion");
  gsap.registerPlugin(ScrollTrigger);
  var desktop=w.matchMedia("(min-width: 901px)").matches;

  /* homepage hero: zoom in on load, then shrink into a framed panel as you scroll */
  var hero=d.querySelector(".hero");
  if(hero){
    var media=hero.querySelector(".hero__media"), vid=media&&media.querySelector("video,img"), cont=hero.querySelector(".hero__grid");
    /* hero content, Pruneyard timing: the H1 blurs in word by word from 0.2s (CSS),
       then the eyebrow, subtitle and button rise in one after another from 0.5s */
    var hh=hero.querySelector("h1.split"); if(hh) requestAnimationFrame(function(){ hh.classList.add("in"); });
    var bits=[].slice.call(hero.querySelectorAll(".hero__head .eyebrow, .hero__sub, .hero__side>.rv"));
    if(bits.length) gsap.from(bits,{y:24,autoAlpha:0,duration:1.1,stagger:.1,delay:.5,ease:"power3.out",clearProps:"transform"});
    if(media&&vid){
      gsap.from(vid,{scale:1.2,duration:2.4,ease:"power3.out"});
      gsap.set(media,{clipPath:"inset(0% 0% 0% 0% round 0px)"});
      gsap.timeline({scrollTrigger:{trigger:hero,start:"top top",end:"bottom top",scrub:true}})
        .to(media,{clipPath:"inset(7% 3% 0% 3% round 5px)",ease:"none"},0)
        .to(vid,{scale:1.12,yPercent:8,ease:"none"},0)
        .to(cont,{yPercent:-18,autoAlpha:.2,ease:"none"},0);
    }
  }

  /* inner-page hero photo: uncovered from the bottom up, settling from a slight zoom */
  $$(".ihero__frame").forEach(function(f){
    gsap.fromTo(f,{clipPath:"inset(100% 0% 0% 0% round 5px)"},{clipPath:"inset(0% 0% 0% 0% round 5px)",duration:1.5,ease:"power4.inOut",delay:.2});
    var im=f.querySelector(".ihero__ph img"); if(im) gsap.from(im,{scale:1.25,duration:2,ease:"power3.out",delay:.2});
  });

  /* stacking process cards: earlier cards step back as the next one arrives */
  if(desktop){
    var cards=$$(".stack__i");
    cards.forEach(function(c,k){
      if(k===cards.length-1) return;
      gsap.to(c,{scale:.92+k*.015,ease:"none",transformOrigin:"50% 0%",
        scrollTrigger:{trigger:cards[k+1],start:"top bottom",end:"top "+(118+(k+1)*14)+"px",scrub:true}});
    });
  }

  /* footer: link columns and contact rows rise in */
  $$(".ftr").forEach(function(f){
    gsap.from($$(".ftr__g li, .ftr__contact li, .ftr__social a",f),{y:40,autoAlpha:0,duration:1,stagger:.04,ease:"power3.out",
      scrollTrigger:{trigger:f,start:"top 85%",once:true}});
  });

  w.addEventListener("load",function(){ ScrollTrigger.refresh(); });
})();
