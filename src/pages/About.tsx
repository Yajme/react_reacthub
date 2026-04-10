import { Mail, MapPin, Calendar } from "lucide-react";

const stats = [
  { id: 1, value: "50+", label: "Articles" },
  { id: 2, value: "12", label: "Contributors" },
  { id: 3, value: "10K", label: "Readers" },
  { id: 4, value: "2024", label: "Since" },
];

const contributors = [
  {
    id: 1,
    name: "Dan Abramov",
    role: "React Core",
    initial: "D",
    color: "from-orange-400 to-red-500",
  },
  {
    id: 2,
    name: "Sophie Alpert",
    role: "Engineering",
    initial: "S",
    color: "from-pink-400 to-purple-500",
  },
  {
    id: 3,
    name: "Sebastian M",
    role: "Architecture",
    initial: "S",
    color: "from-cyan-400 to-blue-500",
  },
  {
    id: 4,
    name: "Andrew Clark",
    role: "Core Team",
    initial: "A",
    color: "from-green-400 to-emerald-500",
  },
];

const contactDetails = [
  { id: 1, icon: Mail, detail: "hello@reacthub.dev" },
  { id: 2, icon: Calendar, detail: "Mon-Fri, 9am-6pm PST" },
  { id: 3, icon: MapPin, detail: "San Francisco, CA" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-[#0a0d1a] text-white p-8">
      <div className="flex flex-col gap-10 container">
        {/* Header */}
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0">
            <span className="text-white text-3xl font-bold">R</span>
          </div>
          <div>
            <h2 className="text-white">ReactHub</h2>
            <p className="text-zinc-400">Advanced React Learning Platform</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map(({ id, value, label }) => (
            <div
              key={id}
              className="bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col gap-1"
            >
              <span className="text-white font-bold text-2xl">{value}</span>
              <span className="text-zinc-400 text-sm">{label}</span>
            </div>
          ))}
        </div>

        {/* About */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-bold">About</h4>
          <p className="text-zinc-400 leading-relaxed">
            ReactHub is a curated platform for learning advanced React concepts.
            We collaborate with React core team members and industry experts to
            bring you in-depth tutorials, real-world patterns, and insider
            knowledge about the React ecosystem.
          </p>
          <p className="text-zinc-400 leading-relaxed">
            Whether you're mastering hooks, exploring concurrent features, or
            building production applications, our content is designed to
            accelerate your journey from intermediate to expert React developer.
          </p>
        </div>

        {/* Contributors */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-bold">Contributors</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {contributors.map(({ id, name, role, initial, color }) => (
              <div
                key={id}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center gap-3"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-linear-to-br ${color} flex items-center justify-center`}
                >
                  <span className="text-white font-bold text-xl">
                    {initial}
                  </span>
                </div>
                <div className="text-center">
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-zinc-400 text-xs">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Get in Touch */}
        <div className="bg-linear-to-br from-indigo-900/60 to-purple-900/40 border border-indigo-500/20 rounded-2xl p-6 flex flex-col gap-5">
          <h4 className="text-white font-bold">Get in Touch</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contactDetails.map(({ id, icon: Icon, detail }) => (
              <div key={id} className="flex items-center gap-3">
                <Icon size={16} className="text-indigo-400 shrink-0" />
                <span className="text-zinc-300 text-sm">{detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
