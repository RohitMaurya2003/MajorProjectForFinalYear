import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
    BookOpen,
    Calendar,
    Search,
    TrendingUp,
    ArrowRight,
    FileText,
    Notebook,
    Rocket,
    Link as LinkIcon,
} from "lucide-react";

const resourcesData = [
    { title: "Roadmaps", desc: "Step-by-step guides to master skills.", icon: Rocket, link: "https://roadmap.sh" },
    { title: "Notes", desc: "Quick revision notes for interviews.", icon: Notebook, link: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/" },
    { title: "Projects", desc: "Real-world project ideas & templates.", icon: FileText, link: "https://www.youtube.com/playlist?list=PL6QREj8te1P6wX9m5KnicnDVEucbOPsqR" },
    { title: "Interview Prep", desc: "DSA patterns & mock questions.", icon: BookOpen, link: "https://leetcode.com/studyplan/top-interview-150/" },
    { title: "Cheat Sheets", desc: "Handy syntax & key concepts.", icon: Calendar, link: "https://www.programiz.com" },
    { title: "External Links", desc: "Curated best internet resources.", icon: LinkIcon, link: "https://www.reuters.com/technology/" },
];

const HomePage = () => {
    const navigate = useNavigate();
    const { authUser, checkAuth } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [showResources, setShowResources] = useState(false);
    const [showSchedule, setShowSchedule] = useState(false);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        date: "",
        time: "",
        message: "",
    });

    useEffect(() => {
        const getUser = async () => {
            await checkAuth();
            setLoading(false);
        };
        getUser();
    }, [checkAuth]);

    const handleMentor = () => {
        if (authUser?.role === "mentor") {
            navigate("/request-fetch");
        } else if (authUser?.role === "mentee") {
            navigate("/mentor-fetch");
        } else {
            navigate("/login");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        emailjs
            .send(
                "service_hxqpk2l",
                "template_gwgngf8",
                formData,
                "OQKVsZ01gCMG8Yrcc"
            )
            .then(
                () => {
                    alert("✅ Session request sent successfully!");
                    setShowSchedule(false);
                    setFormData({ name: "", email: "", date: "", time: "", message: "" });
                },
                (error) => {
                    alert("❌ Failed to send request. Please try again.");
                    console.error(error.text);
                }
            );
    };

    // ✅ Fixed Google Calendar Link Helper
    const generateGoogleCalendarLink = (title, description, date, time) => {
        if (!date || !time) return "#";

        const startDateTime = new Date(`${date}T${time}`);
        const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000);

        const start = startDateTime.toISOString().replace(/-|:|\.\d\d\d/g, "");
        const end = endDateTime.toISOString().replace(/-|:|\.\d\d\d/g, "");

        return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
            title
        )}&dates=${start}/${end}&details=${encodeURIComponent(
            description
        )}&sf=true&output=xml`;
    };

    // ✅ Animation Variants (fix for 'container is not defined')
    const container = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const item = {
        hidden: { y: 40, opacity: 0 },
        show: { y: 0, opacity: 1 },
    };

    if (loading) return <p>Loading...</p>;

    // -----------------------------
    // Resources Page
    // -----------------------------
    if (showResources) {
        return (
            <div className="relative min-h-screen bg-slate-900 text-white overflow-hidden">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-900 via-blue-900 to-slate-900 opacity-70"
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-purple-400 rounded-full opacity-70"
                        initial={{
                            top: Math.random() * window.innerHeight,
                            left: Math.random() * window.innerWidth,
                        }}
                        animate={{ y: [0, -50, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{
                            duration: 8 + Math.random() * 6,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
                <section className="relative z-10 py-24 px-8 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">
                        📚 Resources Hub
                    </h1>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {resourcesData.map(({ title, desc, icon: Icon, link }, i) => (
                            <motion.a
                                key={i}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                className="backdrop-blur-lg bg-slate-800/40 border border-slate-700 rounded-xl p-8 text-center shadow-xl hover:shadow-purple-500/30 transition-all block"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center mx-auto mb-6">
                                    <Icon className="w-8 h-8 text-cyan-300" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2">{title}</h3>
                                <p className="text-slate-300">{desc}</p>
                            </motion.a>
                        ))}
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowResources(false)}
                        className="mt-16 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-400 px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-cyan-400/50 transition-all"
                    >
                        ⬅ Back to Home
                    </motion.button>
                </section>
            </div>
        );
    }

    // -----------------------------
    // Schedule Session Page
    // -----------------------------
    if (showSchedule) {
        return (
            <div className="relative min-h-screen bg-slate-900 text-white overflow-hidden">
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-slate-900 opacity-70"
                    animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-70"
                        initial={{
                            top: Math.random() * window.innerHeight,
                            left: Math.random() * window.innerWidth,
                        }}
                        animate={{ y: [0, -40, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{
                            duration: 6 + Math.random() * 6,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
                <section className="relative z-10 flex flex-col items-center justify-center py-24 px-8">
                    <h1 className="text-5xl font-extrabold mb-8">📅 Schedule a Session</h1>
                    <form
                        onSubmit={handleSubmit}
                        className="w-full max-w-md bg-slate-800 p-6 rounded-xl space-y-4"
                    >
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-md bg-slate-700 text-white"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-md bg-slate-700 text-white"
                            required
                        />
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-md bg-slate-700 text-white"
                            required
                        />
                        <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-md bg-slate-700 text-white"
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Message (Optional)"
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded-md bg-slate-700 text-white"
                        />
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 py-2 rounded-lg font-bold hover:opacity-90"
                        >
                            Send Request
                        </button>

                        {formData.date && formData.time && (
                            <a
                                href={generateGoogleCalendarLink(
                                    "Mentorship Session",
                                    formData.message || "Mentorship session booked",
                                    formData.date,
                                    formData.time
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full mt-2 inline-block text-center bg-green-500 px-4 py-2 rounded-lg font-bold hover:opacity-90"
                            >
                                Add to Google Calendar
                            </a>
                        )}
                    </form>
                    <button
                        onClick={() => setShowSchedule(false)}
                        className="mt-6 bg-purple-500 px-6 py-2 rounded-full hover:opacity-90"
                    >
                        ⬅ Back
                    </button>
                </section>
            </div>
        );
    }

    // -----------------------------
    // Main Home Page
    // -----------------------------
    return (
        <div className="relative min-h-screen overflow-hidden bg-slate-900 text-white">
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-slate-900 opacity-70"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-cyan-400 rounded-full opacity-70"
                    initial={{
                        top: Math.random() * window.innerHeight,
                        left: Math.random() * window.innerWidth,
                    }}
                    animate={{ y: [0, -40, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{
                        duration: 6 + Math.random() * 6,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            <section className="relative z-10 overflow-hidden py-32 px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col md:flex-row items-center justify-between"
                >
                    <div className="text-center md:text-left max-w-2xl">
                        <motion.h1
                            className="text-6xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400 drop-shadow-lg"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                        >
                            Learn from Top Mentors
                        </motion.h1>
                        <p className="text-xl md:text-2xl mb-10 text-cyan-200/80">
                            Supercharge your career with 1-on-1 mentorship, resources, and progress tracking 🚀
                        </p>
                        <motion.button
                            onClick={authUser ? handleMentor : () => navigate("/login")}
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-600 text-white font-bold px-10 py-4 text-xl rounded-full shadow-lg hover:shadow-cyan-500/50 transition-all"
                        >
                            {authUser
                                ? authUser.role === "mentor"
                                    ? "Check Requests"
                                    : "Find Mentors"
                                : "Get Started"}
                        </motion.button>
                    </div>

                    <motion.div
                        className="mt-12 md:mt-0"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >

                    </motion.div>
                </motion.div>

                {/* How It Works Section */}
                <section className="relative z-10 py-24 px-6">
                    <div className="container mx-auto max-w-6xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-center mb-16"
                        >
                            <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-purple-400">
                                How It Works
                            </h2>
                            <div className="h-1 w-20 bg-cyan-400 mx-auto rounded-full mt-3"></div>
                        </motion.div>

                        <motion.div
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        >
                            <motion.div
                                variants={item}
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                className="backdrop-blur-lg bg-slate-800/40 border border-slate-700 rounded-xl p-8 text-center shadow-xl hover:shadow-cyan-500/30 transition-all"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center mx-auto mb-6">
                                    <Search className="w-8 h-8 text-cyan-300" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2">Find Your Mentor</h3>
                                <p className="text-slate-300">
                                    Browse a network of experts across domains.
                                </p>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                className="backdrop-blur-lg bg-slate-800/40 border border-slate-700 rounded-xl p-8 text-center shadow-xl hover:shadow-cyan-500/30 transition-all"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center mx-auto mb-6">
                                    <Calendar className="w-8 h-8 text-cyan-300" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2">Schedule Sessions</h3>
                                <p className="text-slate-300 mb-4">
                                    Book flexible mentorship or interview prep slots.
                                </p>
                                <button
                                    onClick={() => setShowSchedule(true)}
                                    className="mt-2 bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-full hover:opacity-90 font-bold"
                                >
                                    Schedule Now
                                </button>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                className="backdrop-blur-lg bg-slate-800/40 border border-slate-700 rounded-xl p-8 text-center shadow-xl hover:shadow-cyan-500/30 transition-all"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center mx-auto mb-6">
                                    <TrendingUp className="w-8 h-8 text-cyan-300" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2">Track Progress</h3>
                                <p className="text-slate-300">
                                    Keep improving with personalized feedback.
                                </p>
                            </motion.div>

                            <motion.div
                                variants={item}
                                whileHover={{ scale: 1.05, rotate: 1 }}
                                className="backdrop-blur-lg bg-slate-800/40 border border-slate-700 rounded-xl p-8 text-center shadow-xl hover:shadow-cyan-500/30 transition-all"
                            >
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-400/30 flex items-center justify-center mx-auto mb-6">
                                    <BookOpen className="w-8 h-8 text-cyan-300" />
                                </div>
                                <h3 className="text-2xl font-semibold mb-2">Access Resources</h3>
                                <p className="text-slate-300 mb-4">
                                    Use curated materials & templates to excel.
                                </p>
                                <button
                                    onClick={() => setShowResources(true)}
                                    className="mt-2 bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-full hover:opacity-90 font-bold"
                                >
                                    View Resources
                                </button>
                            </motion.div>
                        </motion.div>
                    </div>
                </section>
            </section>
        </div>
    );
};

export default HomePage;
