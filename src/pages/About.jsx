import { useSelector } from "react-redux";
import { Cpu, Users, Award, ShoppingBag, Zap, Shield, Globe, Rocket } from "lucide-react";

const stats = [
  { icon: <ShoppingBag size={24} />, value: "50K+", label: "Products Sold" },
  { icon: <Users size={24} />, value: "100K+", label: "Happy Customers" },
  { icon: <Globe size={24} />, value: "50+", label: "Countries" },
  { icon: <Award size={24} />, value: "15+", label: "Awards Won" },
];

const values = [
  { icon: <Zap size={28} />, title: "Innovation", desc: "Pushing boundaries with cutting-edge technology and forward-thinking solutions." },
  { icon: <Shield size={28} />, title: "Quality", desc: "Every product undergoes rigorous testing to ensure premium quality standards." },
  { icon: <Users size={28} />, title: "Community", desc: "Building a global community of tech enthusiasts and innovators." },
  { icon: <Rocket size={28} />, title: "Performance", desc: "Delivering blazing-fast performance that exceeds expectations." },
];

const team = [
  { name: "Rushikesh Z.", role: "Founder & CEO", color: "from-purple-500 to-blue-500" },
  { name: "Alex Chen", role: "CTO", color: "from-blue-500 to-cyan-500" },
  { name: "Sarah Miller", role: "Head of Design", color: "from-pink-500 to-purple-500" },
  { name: "James Wilson", role: "Lead Engineer", color: "from-cyan-500 to-green-500" },
];

const About = () => {
  const { mode } = useSelector((state) => state.theme);
  const isDark = mode === "dark";

  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-950" : "bg-gray-50"}`}>
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className={`absolute inset-0 ${isDark ? "bg-gradient-to-b from-purple-900/20 to-transparent" : "bg-gradient-to-b from-purple-50 to-transparent"}`} />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-widest">About Zaptro</span>
          <h1 className={`text-4xl md:text-6xl font-bold mt-4 mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>
            Engineered for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Performance</span>
          </h1>
          <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Zaptro Electronics is your premium destination for the latest technology. 
            We curate the finest electronics from top brands worldwide, delivering 
            innovation right to your doorstep.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className={`rounded-2xl p-6 border text-center hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-white border-gray-200"}`}>
              <div className="text-purple-400 flex justify-center mb-3">{stat.icon}</div>
              <p className={`text-3xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{stat.value}</p>
              <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">Our Story</span>
            <h2 className={`text-3xl font-bold mt-3 mb-6 ${isDark ? "text-white" : "text-gray-900"}`}>From Vision to Reality</h2>
            <div className={`space-y-4 leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>
              <p>Founded with a passion for technology, Zaptro began as a small online electronics store with a simple mission: make premium tech accessible to everyone.</p>
              <p>Today, we serve over 100,000 customers across 50+ countries, offering carefully curated electronics from the world&apos;s leading brands.</p>
              <p>We believe technology should empower people. That&apos;s why every product in our catalog is handpicked for quality, performance, and value.</p>
            </div>
          </div>
          <div className="relative">
            <div className={`rounded-2xl p-8 border ${isDark ? "bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-gray-700/50" : "bg-gradient-to-br from-purple-50 to-blue-50 border-gray-200"}`}>
              <Cpu size={80} className="text-purple-400/30 mx-auto mb-4" />
              <div className="text-center">
                <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Since 2020</h3>
                <p className={`mt-2 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Delivering excellence in electronics</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-purple-500/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-500/10 rounded-full blur-xl" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={`py-16 ${isDark ? "bg-gray-900/50" : "bg-white"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">Our Values</span>
            <h2 className={`text-3xl font-bold mt-3 ${isDark ? "text-white" : "text-gray-900"}`}>What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className={`rounded-2xl p-6 border hover:border-purple-500/30 transition-all duration-300 group hover:-translate-y-1 ${isDark ? "bg-gray-800/50 border-gray-700/50" : "bg-gray-50 border-gray-200"}`}>
                <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform">{v.icon}</div>
                <h3 className={`font-semibold text-lg mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>{v.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? "text-gray-400" : "text-gray-500"}`}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-purple-400 text-sm font-medium uppercase tracking-wider">Our Team</span>
          <h2 className={`text-3xl font-bold mt-3 ${isDark ? "text-white" : "text-gray-900"}`}>Meet the Experts</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={i} className="text-center group">
              <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-bold mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {member.name[0]}
              </div>
              <h4 className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{member.name}</h4>
              <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;