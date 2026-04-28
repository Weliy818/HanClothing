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
            锦灰堆艺术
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
                历史渊源
              </a>
            </li>
            <li>
              <a href="#types" className="hover:text-primary transition-colors">
                艺术特色
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-primary transition-colors">
                作品欣赏
              </a>
            </li>
            <li>
              <a href="#culture" className="hover:text-primary transition-colors">
                文化价值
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
                历史渊源
              </a>
            </li>
            <li>
              <a
                href="#types"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                艺术特色
              </a>
            </li>
            <li>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                作品欣赏
              </a>
            </li>
            <li>
              <a
                href="#culture"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 hover:text-primary transition-colors"
              >
                文化价值
              </a>
            </li>
          </ul>
        </div>
      </header>

      {/* 英雄区 */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-dark/50"></div>
          <div className="absolute inset-0 overflow-hidden">
            <div className="w-full h-full animate-carousel">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/img/s1.png')", animationDelay: "0s" }}></div>
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/img/s2.png')", animationDelay: "8s" }}></div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-serif font-bold text-white text-shadow mb-6 fade-in">
            锦灰堆<br />残章焕彩
          </h1>
          <p
            className="text-[clamp(1rem,3vw,1.5rem)] text-white text-shadow max-w-2xl mx-auto mb-10 fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            集破为美，残章焕彩，展现独特的中国传统艺术魅力
          </p>
          <a
            href="#history"
            className="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 hover:shadow-lg fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            探索锦灰堆艺术 <i className="fa fa-arrow-right ml-2"></i>
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#history" className="text-white opacity-80 hover:opacity-100 transition-opacity">
            <i className="fa fa-angle-down text-3xl"></i>
          </a>
        </div>
      </section>

      {/* 历史渊源部分 */}
      <section id="history" className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              锦灰堆的历史渊源
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              锦灰堆艺术源远流长，从元代起源，历经明清发展，展现了中国传统艺术的独特魅力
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
                  <h4 className="text-lg text-accent mb-2">元代</h4>
                  <p className="text-gray-600">
                    锦灰堆艺术起源于元代，相传由画家钱选醉酒后兴起，将饭桌上的吃剩残物信手绘成横卷，并题款“锦灰堆”，这种独特的艺术形式因此得名。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg h-80 overflow-hidden">
                    <img src="/img/a01.jpg" alt="元代锦灰堆示意图" className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
              </div>

              {/* 发展 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 order-2 md:order-1 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg h-80 overflow-hidden">
                    <img src="/img/a02.jpg" alt="明代锦灰堆示意图" className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">发展与演变</h3>
                  <h4 className="text-lg text-accent mb-2">明代</h4>
                  <p className="text-gray-600">
                    明代锦灰堆逐渐兴盛，开始出现在鼻烟壶上，描绘古代文人雅士书房中的常见杂物，如旧书残页、揉皱画幅、发黄报纸等，展现独特的残缺之美。
                  </p>
                </div>
              </div>

              {/* 鼎盛 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 md:text-right slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">鼎盛时期</h3>
                  <h4 className="text-lg text-accent mb-2">清代</h4>
                  <p className="text-gray-600">
                    清代末期，锦灰堆艺术进入鼎盛时期，开始融入书法题材的残片纸张、书信残页、绘画残片、碑帖等，同时吸纳了金石、古印等题材，成为文人雅士喜爱的艺术形式。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg h-80 overflow-hidden">
                    <img src="/img/a03.jpg" alt="清代锦灰堆示意图" className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
              </div>

              {/* 融合 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 order-2 md:order-1 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg h-80 overflow-hidden">
                    <img src="/img/a04.jpg" alt="民国锦灰堆示意图" className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-12 order-1 md:order-2 slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">融合与创新</h3>
                  <h4 className="text-lg text-accent mb-2">民国时期</h4>
                  <p className="text-gray-600">
                    民国初期，锦灰堆的题材中加入了民俗文化元素，受到海派绘画的影响，如钱币、契约等，同时博古元素逐渐融入锦灰堆创作，使其内容更加丰富多样。
                  </p>
                </div>
              </div>

              {/* 传承 */}
              <div className="flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0 md:text-right slide-in">
                  <h3 className="text-2xl font-serif font-bold text-primary mb-3">传承与保护</h3>
                  <h4 className="text-lg text-accent mb-2">当代</h4>
                  <p className="text-gray-600">
                    由于绘画难度高，锦灰堆在新中国解放后逐渐没落。近年来，随着传统文化的复兴，锦灰堆艺术重新受到关注，2013年被列入山东省非物质文化遗产，得到了更好的保护和传承。
                  </p>
                </div>
                <div className="md:w-1/2 md:pl-12 scale-in">
                  <div className="bg-light p-4 rounded-lg shadow-lg h-80 overflow-hidden">
                    <img src="/img/a05.png" alt="当代锦灰堆传承" className="w-full h-full object-cover rounded-lg" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 艺术特色部分 */}
      <section id="types" className="py-20 bg-gradient-to-b from-light to-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              锦灰堆的艺术特色
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              锦灰堆艺术融合多种技法，展现独特的残缺之美
            </p>
          </div>

          {/* 艺术特色卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 残缺之美 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/01.jpg" alt="残缺之美" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">残缺之美</h3>
                <p className="text-gray-600 mb-4">
                  锦灰堆画面中的物品一般呈现出不完整的、焦黄的边缘和底色，给人以被折断、烧制过后残留物的感觉，展现出独特的残缺之美。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 艺术特征
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    独特美学
                  </span>
                </div>
              </div>
            </div>

            {/* 多种技法 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/02.jpg" alt="多种技法" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">多种技法</h3>
                <p className="text-gray-600 mb-4">
                  锦灰堆采用工笔、写意等技法，并结合了书法中的真、草、隶、篆、行、印刷体等各种字体，以及拓片、碑帖、画像砖等多种元素。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 创作技法
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    融合多样
                  </span>
                </div>
              </div>
            </div>

            {/* 堆叠构图 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/03.jpg" alt="堆叠构图" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">堆叠构图</h3>
                <p className="text-gray-600 mb-4">
                  锦灰堆通过叠加、套嵌、烟熏、做旧等多种手法，将古代文人的作品或其书房的部件、杂物以相对写实的方式和堆叠的形式表现在画面中。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 构图特点
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    层次丰富
                  </span>
                </div>
              </div>
            </div>

            {/* 题材广泛 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/04.jpg" alt="题材广泛" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">题材广泛</h3>
                <p className="text-gray-600 mb-4">
                  锦灰堆涉及多种题材，包括人物、山水、花鸟等，以及旧书残页、揉皱画幅、发黄报纸、门券邮票、钱币、契约等各种杂物。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 创作题材
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    丰富多彩
                  </span>
                </div>
              </div>
            </div>

            {/* 工艺难度 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/05.jpg" alt="工艺难度" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">工艺难度</h3>
                <p className="text-gray-600 mb-4">
                  创作锦灰堆需要精通各种字体、画法，熟知各种碑拓、印章等，对艺术家的技艺要求很高，因此成为一种珍贵的传统艺术形式。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 技艺要求
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    技艺精湛
                  </span>
                </div>
              </div>
            </div>

            {/* 文化内涵 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl img-hover">
              <div className="w-full h-60 overflow-hidden">
                <img src="/img/06.jpg" alt="文化内涵" className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-primary mb-2">文化内涵</h3>
                <p className="text-gray-600 mb-4">
                  锦灰堆通过对古代文人生活物品的描绘，展现了中国传统文化的深厚底蕴，表达了对历史的尊重和对文化传承的重视。
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-accent">
                    <i className="fa fa-feather-alt mr-1"></i> 文化意义
                  </span>
                  <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">
                    传承经典
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 锦灰堆创作过程 */}
          <div className="mt-20 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">
              锦灰堆的创作过程
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="bg-primary/10 p-0 rounded-lg shadow-md flex items-center justify-center h-64">
                <img src="/img/shifu.png" alt="锦灰堆创作流程" className="w-full h-full object-cover rounded-lg" />
              </div>

              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">框定轮廓</h4>
                    <p className="text-gray-600">
                      首先在画纸上框定轮廓，确定整体布局和构图范围，为后续的创作打下基础。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">设计布局</h4>
                    <p className="text-gray-600">
                      设计摹画若干重叠交错的小事物，诸如旧书的残页、揉皱的画幅、发黄的报纸等，规划它们的位置和层次。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">技法运用</h4>
                    <p className="text-gray-600">
                      采用工笔、写意等技法，并结合书法中的各种字体，以及拓片、碑帖等元素，运用叠加、套嵌等手法。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">做旧处理</h4>
                    <p className="text-gray-600">
                      对画面进行做旧处理，使物品呈现出不完整的、焦黄的边缘和底色，给人以被折断、烧制过后残留物的感觉。
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="bg-primary/10 p-2 rounded-full mr-4 mt-1">
                    <i className="fa fa-check text-primary"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">上色润色</h4>
                    <p className="text-gray-600">
                      对画面进行上色和润色，增强画面的层次感和真实感，使各种元素和谐统一，展现出独特的艺术效果。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 作品欣赏 */}
      <section id="gallery" className="py-20 bg-white/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              锦灰堆作品欣赏
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              欣赏锦灰堆的独特艺术魅力和精美作品
            </p>
          </div>

          {/* 作品欣赏 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/baisui.jpg" alt="百岁祝寿图" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《百岁祝寿图》</h3>
                  <p className="text-sm">清代名僧六舟创作的锦灰堆作品，以拓片形式制作，展现了独特的艺术魅力</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/ruyi.jpg" alt="如意" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《如意》</h3>
                  <p className="text-sm">传统锦灰堆作品，融合了书法、绘画、拓片等多种元素，展现了丰富的文化内涵</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/yutu.jpg" alt="玉兔迎春" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《玉兔迎春》</h3>
                  <p className="text-sm">现代锦灰堆作品，结合传统技法与现代审美，展现了锦灰堆艺术的传承与创新</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/sitiao.jpg" alt="锦灰堆四条屏" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《锦灰堆四条屏》</h3>
                  <p className="text-sm">清光绪年间孙鸣球创作的经典作品，展现了锦灰堆艺术的独特风格和精湛技艺</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/jipo.jpg" alt="集破图" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《集破图》</h3>
                  <p className="text-sm">传统锦灰堆作品，通过堆叠各种残片，展现了残缺之美和丰富的文化底蕴</p>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl shadow-lg group img-hover">
              <div className="w-full h-80 overflow-hidden">
                <img src="/img/tuanshan.jpg" alt="锦灰堆扇" className="w-full h-full object-cover" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">《锦灰堆扇》</h3>
                  <p className="text-sm">现代锦灰堆作品，融合了传统元素与现代设计，展现了锦灰堆艺术的时代魅力</p>
                </div>
              </div>
            </div>
          </div>

          {/* 锦灰堆细节展示 */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow aspect-square">
              <img src="/img/w1.png" alt="作品1" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow aspect-square">
              <img src="/img/w2.png" alt="作品2" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow aspect-square">
              <img src="/img/w3.png" alt="作品3" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow aspect-square">
              <img src="/img/w4.png" alt="作品4" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 文化价值部分 */}
      <section id="culture" className="py-20 bg-gradient-to-b from-secondary/20 to-light gradient-border">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-serif font-bold text-primary mb-4">
              锦灰堆的文化价值
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
              锦灰堆不仅是一种艺术形式，更是中华文化的重要载体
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
                锦灰堆承载着丰富的文化内涵，通过对古代文人生活物品的描绘，展现了中国传统文化的深厚底蕴，是中华优秀传统文化的重要组成部分。
              </p>
            </div>

            {/* 艺术价值 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <i className="fa fa-paint-brush text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">艺术价值</h3>
              <p className="text-gray-600">
                锦灰堆融合了多种艺术技法，展现了独特的残缺之美，是中国传统艺术中的瑰宝。它不仅丰富了中国绘画的表现形式，也为世界艺术宝库增添了独特的东方艺术风格。
              </p>
            </div>

            {/* 历史意义 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <i className="fa fa-history text-2xl text-primary"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-4">历史意义</h3>
              <p className="text-gray-600">
                锦灰堆通过对古代文献、文物的描绘，为我们了解历史提供了独特的视角。它不仅是艺术作品，也是历史的见证，有助于我们更好地理解和传承中华民族的历史文化。
              </p>
            </div>
          </div>

          {/* 现代传承 */}
          <div className="mt-16 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-serif font-bold text-primary mb-8 text-center">
              锦灰堆的现代传承与创新
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-gray-600">
                  在当代社会，锦灰堆艺术正以新的形式得到传承和发展。随着传统文化的复兴，越来越多的人开始了解和欣赏锦灰堆艺术，一些艺术家也在传统技法的基础上进行创新。
                </p>

                <p className="text-gray-600">
                  现代锦灰堆作品不仅保留了传统的艺术特色，还融入了现代元素和审美观念，使这一古老的艺术形式在当代焕发新的生机。同时，锦灰堆也被列入非物质文化遗产，得到了更好的保护和传承。
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">非遗保护</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">艺术展览</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">文化传承</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">艺术创新</span>
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm">教育推广</span>
                </div>
              </div>

              <div className="bg-primary/10 p-8 rounded-lg shadow-md flex items-center justify-center">
                <div className="text-center">
                  <i className="fa fa-paint-brush text-4xl text-primary mb-4"></i>
                  <h4 className="font-bold text-lg text-primary mb-2">现代锦灰堆传承</h4>
                  <p className="text-gray-600">非遗保护 · 艺术展览 · 文化传承 · 艺术创新 · 教育推广</p>
                </div>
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
              <h3 className="text-2xl font-serif font-bold mb-4">锦灰堆艺术</h3>
              <p className="text-gray-400 mb-4">传承锦灰堆艺术，弘扬中华美学</p>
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
                    历史渊源
                  </a>
                </li>
                <li>
                  <a href="#types" className="text-gray-400 hover:text-white transition-colors">
                    艺术特色
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="text-gray-400 hover:text-white transition-colors">
                    作品欣赏
                  </a>
                </li>
                <li>
                  <a href="#culture" className="text-gray-400 hover:text-white transition-colors">
                    文化价值
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">联系我们</h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <i className="fa fa-envelope-o mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">contact@jinhuidui.com</span>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-phone mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">+86 123 4567 8910</span>
                </li>
                <li className="flex items-start">
                  <i className="fa fa-map-marker mt-1 mr-3 text-gray-400"></i>
                  <span className="text-gray-400">北京市朝阳区锦灰堆艺术中心</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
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