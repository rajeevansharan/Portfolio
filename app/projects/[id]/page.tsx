"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    IconArrowLeft,
    IconBrandGithub,
    IconExternalLink,
    IconTag,
    IconBriefcase
} from "@tabler/icons-react";
import { Sidebar } from "@/components/ui/sidebar";
import { Footer } from "@/components/ui/footer";

const ProjectDetail = () => {
    const { id } = useParams();
    const [project, setProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const res = await fetch("/api/admin/files?file=projects.json", {
                    cache: "no-store",
                });
                const data = await res.json();
                // ID might be number or string in the JSON
                const foundProject = data.find((p: any) => String(p.id) === id);

                if (foundProject) {
                    // Normalize the project data structure (handling both old/new schemas)
                    setProject({
                        ...foundProject,
                        description: foundProject.description || foundProject.des,
                        tags: foundProject.technologies || foundProject.iconLists || foundProject.tags || [],
                        image: foundProject.image || foundProject.img,
                        githublink: foundProject.githubLink || foundProject.githublink,
                        link: foundProject.liveLink || foundProject.link,
                    });
                }
            } catch (error) {
                console.error("Failed to fetch project details", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-accentColors-primary/30 border-t-accentColors-primary rounded-full animate-spin" />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-white p-4">
                <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                <p className="text-zinc-400 mb-8 text-center max-w-md">
                    The project you are looking for doesn&apos;t exist or has been removed.
                </p>
                <Link
                    href="/#projects"
                    className="flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                >
                    <IconArrowLeft size={20} />
                    Back to Projects
                </Link>
            </div>
        );
    }

    return (
        <main className="relative bg-zinc-950 text-white min-h-screen w-full overflow-x-hidden">
            <Sidebar />

            <div className="lg:ml-20">
                {/* Background elements - Animated to match the premium theme */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
                    <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-accentColors-primary/10 rounded-full filter blur-[150px] animate-moveInCircle opacity-30" />
                    <div className="absolute bottom-[20%] right-[5%] w-[35rem] h-[35rem] bg-accentColors-secondary/10 rounded-full filter blur-[120px] animate-moveHorizontal opacity-20" />
                </div>

                <div className="max-w-6xl mx-auto px-6 sm:px-10 py-12 md:py-24">
                    {/* Breadcrumb and Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-12 md:mb-16"
                    >
                        <Link
                            href="/#projects"
                            className="inline-flex items-center gap-2 text-zinc-500 hover:text-accentColors-primary transition-all group mb-8 py-2 border-b border-transparent hover:border-accentColors-primary/30"
                        >
                            <IconArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            <span className="text-sm font-medium tracking-wide uppercase">All Projects</span>
                        </Link>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div className="max-w-3xl">
                                <div className="flex items-center gap-3 text-accentColors-primary mb-4">
                                    <div className="w-10 h-[2px] bg-accentColors-primary hidden sm:block"></div>
                                    <span className="text-sm font-bold uppercase tracking-[0.2em]">Project Case Study</span>
                                </div>
                                <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400">
                                    {project.title}
                                </h1>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Left Column: Image and Description */}
                        <div className="lg:col-span-8 space-y-12">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative aspect-video rounded-3xl overflow-hidden border border-zinc-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
                            >
                                <Image
                                    src={project.image || "/placeholder.svg"}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                                    priority
                                    unoptimized
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="space-y-10"
                            >
                                <div className="prose prose-invert max-w-none">
                                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                                        <IconBriefcase size={16} className="text-accentColors-primary" />
                                        <span className="text-xs font-bold uppercase tracking-wider">Project Overview</span>
                                    </div>
                                    <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed font-light whitespace-pre-wrap">
                                        {project.description}
                                    </p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Column: Meta Info and Links */}
                        <div className="lg:col-span-4">
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7, delay: 0.5 }}
                                className="sticky top-24 space-y-8"
                            >
                                <div className="bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden group">
                                    {/* Subtle card accent highlight */}
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-accentColors-primary/5 rounded-full filter blur-3xl" />

                                    <div className="relative space-y-10">
                                        {/* Technologies */}
                                        <div className="space-y-6">
                                            <h3 className="text-xs uppercase tracking-[0.2em] text-accentColors-primary font-bold flex items-center gap-3">
                                                <IconTag size={16} />
                                                Technologies
                                            </h3>
                                            <div className="flex flex-wrap gap-2.5">
                                                {project.tags?.length > 0 ? (
                                                    project.tags.map((tag: string) => (
                                                        <span
                                                            key={tag}
                                                            className="px-4 py-2 bg-zinc-800/80 border border-zinc-700/50 rounded-xl text-xs font-medium text-zinc-300 hover:border-accentColors-primary/50 transition-colors"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-zinc-500 italic text-sm">No technologies specified</span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Action Links */}
                                        <div className="space-y-4 pt-8 border-t border-zinc-800/50 flex flex-col">
                                            {project.link && (
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-accentColors-primary to-accentColors-secondary text-black font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_20px_rgba(0,216,255,0.2)]"
                                                >
                                                    <IconExternalLink size={20} />
                                                    Live Preview
                                                </a>
                                            )}
                                            {project.githublink && (
                                                <a
                                                    href={project.githublink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-zinc-800/50 hover:bg-zinc-800 text-white font-bold rounded-2xl border border-zinc-700/50 hover:border-zinc-600 transition-all active:scale-[0.98]"
                                                >
                                                    <IconBrandGithub size={20} />
                                                    Source Code
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Visual accent below card */}
                                <div className="px-6 py-4 rounded-2xl bg-accentColors-primary/5 border border-accentColors-primary/10 flex items-center justify-between">
                                    <span className="text-xs text-zinc-500 font-medium tracking-tight">Need a similar project?</span>
                                    <Link href="/#contact" className="text-xs text-accentColors-primary font-bold hover:underline">Get in touch →</Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </main>
    );
};

export default ProjectDetail;
