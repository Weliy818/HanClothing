'use client';
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navbarRef = useRef<HTMLDivElement>(null);
  const backToTopRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // 导航栏滚动效果
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 滚动动画
  useEffect(() => {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll(".slide-in, .scale-in, .fade-in");

      elements.forEach((element) => {
        const htmlElement = element as HTMLElement;
        const elementPosition = htmlElement.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;

        if (elementPosition < screenPosition) {
          htmlElement.style.opacity = "1";
          htmlElement.style.transform = "translate(0)";
        }
      });
    };

    // 初始设置
    const elements = document.querySelectorAll(".slide-in, .scale-in, .fade-in");
    elements.forEach((element) => {
      const htmlElement = element as HTMLElement;
      if (htmlElement.classList.contains("slide-in")) {
        htmlElement.style.opacity = "0";
        htmlElement.style.transform = "translateX(-30px)";
        htmlElement.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      } else if (htmlElement.classList.contains("scale-in")) {
        htmlElement.style.opacity = "0";
        htmlElement.style.transform = "scale(0.9)";
        htmlElement.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      } else if (htmlElement.classList.contains("fade-in")) {
        htmlElement.style.opacity = "0";
        htmlElement.style.transform = "translateY(20px)";
        htmlElement.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      }
    });

    // 执行初始动画
    animateOnScroll();

    // 滚动时执行动画
    window.addEventListener("scroll", animateOnScroll);
    return () => window.removeEventListener("scroll", animateOnScroll);
  }, []);

  // 返回顶部功能
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="font-sans bg-light text-dark antialiased">
      {/* 导航栏 */}
      <header
        id="navbar"
        ref={navbarRef}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "nav-scrolled bg-white/95" : "bg-transparent"}`}
      >
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-serif font-bold text-primary">
            华夏霓裳
          </a>

          {/* 桌面导航 */}
          <ul className="hidden md:flex space-x-8">
            <li>
              <a href="#home" className="hover:text-primary transition-colors">
                首页
              </a>
            </li>
            <li>
              <a href="#history" className="hover:text-primary transition-colors">
                历史发展
              </a>
            </li>
            <li>
              <a href="#types" className="hover:text-primary transition-colors">
                汉服种类
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-primary transition-colors">
                汉服图鉴
              </a>
            </li>
            <li>
              <a href="#culture" className="hover:text-primary transition-colors">
                文化意义
              </a>
            </li>
          </ul>

          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-dark focus:outline-none"
          >
            <i className={`fa ${mobileMenuOpen ? "fa-times" : "fa-bars"} text-xl`}></i>
          </button>
        </nav>

        {/* 移动端导航菜单 */}
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className={`md:hidden bg-white absolute w-full shadow-lg transition-all duration-300 ${mobileMenuOpen ? "block" : "hidden"}`}
        >
          <ul className="container mx-auto px-4 py-2 space-y-3">
            <li>
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                首页
              </a>
            </li>
            <li>
              <a
                href="#history"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                历史发展
              </a>
            </li>
            <li>
              <a
                href="#types"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                汉服种类
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                汉服图鉴
              </a>
            </li>
            <li>
              <a
                href="#culture"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                文化意义
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* 英雄区 */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/img/side.png"
            alt="汉服背景"
            fill
            className="w-full h-full object-cover object-center opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-dark/50"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-serif font-bold text-white text-shadow mb-6 fade-in">
            华夏霓裳<br />汉服之美
          </h1>
          <p
            className="text-[clamp(1rem,3vw,1.5rem)] text-white text-shadow max-w-2xl mx-auto mb-10 fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            承载千年文化，展现东方神韵
          </p>
          <a
            href="#history"
            className="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            探索汉服文化 <i className="fa fa-arrow-right ml-2"></i>
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#history" className="text-white opacity-80 hover:opacity-100 transition-opacity">
            <i className="fa fa-angle-down text-3xl"></i>
          </a>
        </div>
      </section>

      {/* 历史发展部分 */}
      <section id="history" className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              汉服的历史发展
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              汉服历经数千年演变，见证了中华文明的发展历程
            </p>
          </div>

          {/* 时间轴 */}
          <div className="relative">
            {/* 中心线 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-secondary"></div>

            {/* 时间节点 */}
            <div className="space-y-24">
              {/* 起源 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 md:text-right slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">起源与雏形</h3>
                  <h4 className="text-lg text-accent mb-2">上古时期 - 商周</h4>
                  <p className="text-gray-600">
                    汉服最早可追溯到黄帝时期，至商周时期逐渐形成基本形制。这一时期的服饰以上衣下裳为基本特征，衣裳相连的深衣制也开始出现。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg">
                    <Image
                      src="/img/shangzhou.png"
                      alt="商周服饰"
                      width={600}
                      height={300}
                      className="w-full h-64 object-cover rounded"
                    />
                  </div>
                </div>
              </div>

              {/* 发展 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 order-2 md:order-1 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg">
                    <Image
                      src="/img/weiji.JPG"
                      alt="秦汉服饰"
                      width={600}
                      height={300}
                      className="w-full h-64 object-cover rounded"
                    />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">发展与成熟</h3>
                  <h4 className="text-lg text-accent mb-2">秦汉 - 魏晋南北朝</h4>
                  <p className="text-gray-600">
                    秦汉时期，深衣制盛行，袍服成为主流。魏晋南北朝时期，服饰风格趋于洒脱飘逸，宽衣博带成为时尚，体现了当时的玄学思想和文人风骨。
                  </p>
                </div>
              </div>

              {/* 鼎盛 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 md:text-right slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">鼎盛与繁荣</h3>
                  <h4 className="text-lg text-accent mb-2">隋唐 - 宋代</h4>
                  <p className="text-gray-600">
                    唐代服饰雍容华贵，色彩艳丽，襦裙制达到顶峰。宋代服饰则崇尚简约素雅，褙子流行，体现了理学思想的影响和文人审美情趣。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg">
                    <Image
                      src="/img/tangsong.jpg"
                      alt="唐宋服饰"
                      width={600}
                      height={300}
                      className="w-full h-64 object-cover rounded"
                    />
                  </div>
                </div>
              </div>

              {/* 定式 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 order-2 md:order-1 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg">
                    <Image
                      src="/img/mingzhi.png"
                      alt="明代服饰"
                      width={600}
                      height={300}
                      className="w-full h-64 object-cover rounded"
                    />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">定式与传承</h3>
                  <h4 className="text-lg text-accent mb-2">明代</h4>
                  <p className="text-gray-600">
                    明代汉服集历代之大成，形制完备，款式多样。袍衫、袄裙、褙子等形制规范化，成为汉服的经典样式，对东亚服饰文化产生深远影响。
                  </p>
                </div>
              </div>

              {/* 复兴 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 md:text-right slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">复兴与传承</h3>
                  <h4 className="text-lg text-accent mb-2">当代</h4>
                  <p className="text-gray-600">
                    21世纪以来，汉服文化逐渐复兴，越来越多的年轻人开始了解、喜爱并穿着汉服，传承中华优秀传统文化，让汉服之美重新绽放光彩。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg">
                    <Image
                      src="/img/now.png"
                      alt="现代汉服"
                      width={600}
                      height={300}
                      className="w-full h-64 object-cover rounded"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 汉服种类部分 */}
      <section id="types" className="py-20 bg-gradient-to-b from-light to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              汉服的种类
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              汉服形制丰富多样，体现了不同时代的审美特征和穿着场合
            </p>
          </div>

          {/* 汉服种类卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 深衣 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic1.png"
                alt="深衣"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">深衣</h3>
                <p className="text-gray-600 mb-4">
                  衣裳相连，被体深邃，是汉服体系中最重要的礼服之一，象征着天道之圆融，地道之方正。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 先秦至魏晋
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    礼服
                  </span>
                </div>
              </div>
            </div>

            {/* 襦裙 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic2.png"
                alt="襦裙"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">襦裙</h3>
                <p className="text-gray-600 mb-4">
                  上身穿短襦，下身着长裙，是汉服中最常见的女装样式，风格秀丽典雅，流行于各个朝代。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 战国至明清
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    常服
                  </span>
                </div>
              </div>
            </div>

            {/* 褙子 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic3.png"
                alt="褙子"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">褙子</h3>
                <p className="text-gray-600 mb-4">
                  直领对襟，两侧开衩，衣长及膝或更长，男女皆可穿着，宋代最为流行。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 宋代盛行
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    常服
                  </span>
                </div>
              </div>
            </div>

            {/* 袄裙 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic4.png"
                alt="袄裙"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">袄裙</h3>
                <p className="text-gray-600 mb-4">
                  上身穿袄，下身着裙，袄为有衬里或夹层的上衣，是明代女子的主要着装样式。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 明代
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    常服
                  </span>
                </div>
              </div>
            </div>

            {/* 圆领袍 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic5.png"
                alt="圆领袍"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">圆领袍</h3>
                <p className="text-gray-600 mb-4">
                  圆领窄袖，袍长及踝，原为男子常服，唐代后成为官员公服，亦为汉服男装代表样式。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 隋唐至明清
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    公服/常服
                  </span>
                </div>
              </div>
            </div>

            {/* 披风 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <Image
                src="/img/relic6.png"
                alt="披风"
                width={600}
                height={300}
                className="w-full h-60 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">披风</h3>
                <p className="text-gray-600 mb-4">
                  无袖、对襟、长及膝下，为明代男女皆可穿着的外套，可挡风御寒，亦可作装饰。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-calendar mr-1"></i> 明代
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    外套
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 汉服结构解析 */}
          <div className="mt-20 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">
              汉服的基本结构
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <Image
                  src="/img/one.png"
                  alt="汉服结构示意图"
                  width={600}
                  height={400}
                  className="w-full rounded-lg shadow-md"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">交领右衽</h4>
                    <p className="text-gray-600">
                      衣襟交叉，向右掩，是汉服最典型的特征，体现了古人&quot;以右为尊&quot;的思想。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">上衣下裳</h4>
                    <p className="text-gray-600">
                      上身穿衣，下身穿裳（裙），象征着天地乾坤，体现了古人的宇宙观。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">宽袍大袖</h4>
                    <p className="text-gray-600">
                      袖子宽大，象征着天道圆融，袖口收窄，称为&quot;祛&quot;，象征着规矩。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">系带隐扣</h4>
                    <p className="text-gray-600">
                      用系带固定衣物，少用或不用扣子，体现了含蓄内敛的东方美学。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">中缝垂带</h4>
                    <p className="text-gray-600">
                      衣服背后有一条直缝，贯穿上下，象征着做人要正直；腰系大带，象征着权衡。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 汉服图鉴 */}
      <section id="gallery" className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              汉服图鉴
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              欣赏汉服的精美细节和多样风貌
            </p>
          </div>

          {/* 图片画廊 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic1.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">曲裾深衣</h3>
                  <p className="text-sm">秦汉时期的礼服样式，绕襟曲裾，庄重典雅</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic2.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">齐胸襦裙</h3>
                  <p className="text-sm">唐代流行款式，裙腰高至胸部，飘逸灵动</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic3.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">褙子</h3>
                  <p className="text-sm">宋代经典款式，简约素雅，男女皆宜</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic4.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">袄裙</h3>
                  <p className="text-sm">明代女子常服，保暖实用，端庄大方</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic5.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">圆领袍</h3>
                  <p className="text-sm">古代男子公服，亦为常服，简洁大气</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <Image
                src="/img/relic6.png"
                alt="汉服展示"
                width={600}
                height={400}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">霞帔</h3>
                  <p className="text-sm">古代命妇礼服配饰，华美精致，象征身份</p>
                </div>
              </div>
            </div>
          </div>

          {/* 汉服细节展示 */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="/img/a1.png"
                alt="汉服细节"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="/img/a2.png"
                alt="汉服细节"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="/img/a3.png"
                alt="汉服细节"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <Image
                src="/img/a4.png"
                alt="汉服细节"
                width={300}
                height={200}
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 文化意义部分 */}
      <section id="culture" className="py-20 bg-gradient-to-b from-secondary/20 to-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              汉服的文化意义
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              汉服不仅是服饰，更是中华文化的重要载体
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 文化内涵 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <i className="fa fa-book text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">文化内涵</h3>
              <p className="text-gray-600">
                汉服承载着丰富的文化内涵，其形制、色彩、纹饰都蕴含着古人的哲学思想、审美观念和礼仪制度，是中华传统文化的重要组成部分。
              </p>
            </div>

            {/* 民族认同 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <i className="fa fa-users text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">民族认同</h3>
              <p className="text-gray-600">
                汉服作为汉族的传统服饰，是民族文化身份的重要标志。汉服的复兴有助于增强民族认同感和文化自信心，传承和弘扬中华优秀传统文化。
              </p>
            </div>

            {/* 礼仪教化 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <i className="fa fa-university text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">礼仪教化</h3>
              <p className="text-gray-600">
                汉服与中华礼仪密不可分，穿着汉服行传统礼仪，有助于传承中华礼仪文化，培养人们的道德修养和文化素养，促进社会文明进步。
              </p>
            </div>
          </div>

          {/* 现代传承 */}
          <div className="mt-16 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">
              汉服的现代传承与创新
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-gray-600">
                  在当代社会，汉服文化正以新的形式得到传承和发展。越来越多的年轻人加入到汉服复兴的行列中，通过汉服活动、社交媒体分享、文化展演等方式，让汉服走进日常生活。
                </p>

                <p className="text-gray-600">
                  同时，现代设计师也在传统汉服的基础上进行创新，将汉服元素与现代时尚相结合，推出既保留传统韵味又符合现代审美的新式汉服，使汉服在当代焕发新的生机。
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">汉服节</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">传统文化活动</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">汉服婚礼</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">汉服摄影</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">汉服设计</span>
                </div>
              </div>

              <div>
                <Image
                  src="/img/all.jpg"
                  alt="现代汉服活动"
                  width={600}
                  height={400}
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-dark text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">华夏霓裳</h3>
              <p className="text-gray-400 mb-4">传承汉服文化，弘扬中华美学</p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fa fa-weibo text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fa fa-wechat text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fa fa-instagram text-xl"></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className="fa fa-youtube-play text-xl"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">快速链接</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-gray-400 hover:text-white transition-colors">
                    首页
                  </a>
                </li>
                <li>
                  <a href="#history" className="text-gray-400 hover:text-white transition-colors">
                    历史发展
                  </a>
                </li>
                <li>
                  <a href="#types" className="text-gray-400 hover:text-white transition-colors">
                    汉服种类
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="text-gray-400 hover:text-white transition-colors">
                    汉服图鉴
                  </a>
                </li>
                <li>
                  <a href="#culture" className="text-gray-400 hover:text-white transition-colors">
                    文化意义
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">联系我们</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <i className="fa fa-envelope-o mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">contact@huaxianishang.com</span>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-phone mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">+86 123 4567 8910</span>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-map-marker mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">北京市朝阳区汉服文化中心</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2023 华夏霓裳 - 汉服文化网. 保留所有权利.</p>
          </div>
        </div>
      </footer>

      {/* 返回顶部按钮 */}
      <button
        id="back-to-top"
        ref={backToTopRef}
        onClick={handleBackToTop}
        className={`fixed bottom-8 right-8 bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:bg-primary/90 ${scrolled ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        <i className="fa fa-arrow-up"></i>
      </button>
    </div>
  );
}