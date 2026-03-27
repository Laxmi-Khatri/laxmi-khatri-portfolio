'use client'
import { motion } from "motion/react";
import { HIGHLIGHTS } from "../data/constants";

export function About() {
	const highlights = HIGHLIGHTS;

	return (
		<section id="about" className="py-24 relative">
			<div className="max-w-[1400px] mx-auto px-6 md:px-12">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="mb-16"
				>
					<h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 text-glow">
						About <span className="text-gradient">Me</span>
					</h2>
					<div className="w-20 h-1 bg-gradient-accent rounded-full" />
				</motion.div>

				<div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						className="space-y-6 order-2 md:order-1"
					>
						<p className="text-lg text-slate-300 leading-relaxed">
							Results-driven Full Stack Developer with 5+ years of experience
							building and scaling production-grade web applications across
							blockchain, real-time gaming, fintech, and AI-powered products.
						</p>
						<p className="text-lg text-slate-300 leading-relaxed">
							Proven team leadership professional with a track record of leading
							cross-functional teams, mentoring developers, shipping multiple
							concurrent live products, and integrating emerging technologies
							including Web3/DeFi, LLM-based automation, and GraphQL APIs.
						</p>
						<div className="pt-6 grid grid-cols-2 gap-6">
							{highlights.map((item, idx) => (
								<div
									key={idx}
									className="flex flex-col gap-3 p-4 glass-card hover:bg-white/10 transition-colors"
								>
									<div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
										{item.icon}
									</div>
									<div>
										<h3 className="text-white font-semibold mb-1">
											{item.title}
										</h3>
										<p className="text-sm text-slate-400">{item.desc}</p>
									</div>
								</div>
							))}
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						className="relative flex justify-center order-1 md:order-2"
					>
						<div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-accent animate-[spin_10s_linear_infinite]">
							<div className="w-full h-full rounded-full bg-space overflow-hidden border-0 border-space animate-[spin_10s_linear_infinite_reverse]">
								{/* Profile Photo */}
								<img
									src="/photo.jpg"
									alt="Laxmi Khatri"
									className="w-full h-full object-cover rounded-full"
									referrerPolicy="no-referrer"
								/>
							</div>
						</div>

						{/* Decorative elements */}
						<div className="absolute -top-10 -right-10 w-32 h-32 bg-violet/20 rounded-full blur-2xl" />
						<div className="absolute -bottom-10 -left-10 w-32 h-32 bg-magenta/20 rounded-full blur-2xl" />
					</motion.div>
				</div>
			</div>
		</section>
	);
}
