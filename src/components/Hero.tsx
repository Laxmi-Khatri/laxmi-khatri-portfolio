import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

const ROLES = [
	"Senior Full Stack Developer",
	"Tech Lead & Team Builder",
	"AI Integration Expert",
	"Real-Time Systems Architect",
];

const LAYER_CONFIGS = [
	{
		label: "Frontend",
		radiusFactor: 0.17,
		duration: 50,
		reverse: false,
		ringClass: "hero-ring-frontend",
		color: "rgba(99,102,241,0.35)",
		skills: [
			{ icon: "react-plain", color: "#61DAFB", label: "React.js", angle: 0 },
			{
				icon: "nextjs-plain",
				color: "#000000",
				label: "Next.js",
				angle: 120,
			},
			{
				icon: "typescript-plain",
				color: "#3178C6",
				label: "TypeScript",
				angle: 240,
			},
		],
	},
	{
		label: "Backend",
		radiusFactor: 0.3,
		duration: 70,
		reverse: true,
		ringClass: "hero-ring-backend",
		color: "rgba(139,92,246,0.25)",
		skills: [
			{ icon: "nodejs-plain", color: "#539E43", label: "Node.js", angle: 0 },
			{
				icon: "express-original-wordmark",
				color: "#000000",
				label: "Express.js",
				angle: 90,
			},
			{ icon: "graphql-plain", color: "#E10098", label: "GraphQL", angle: 180 },
			{
				icon: "socketio-original",
				color: "#000000",
				label: "Socket.IO",
				angle: 270,
			},
		],
	},
	{
		label: "Database",
		radiusFactor: 0.42,
		duration: 55,
		reverse: false,
		ringClass: "hero-ring-database",
		color: "rgba(168,85,247,0.20)",
		skills: [
			{ icon: "mongodb-plain", color: "#47A248", label: "MongoDB", angle: 0 },
			{
				icon: "postgresql-plain",
				color: "#4169E1",
				label: "PostgreSQL",
				angle: 90,
			},
			{ icon: "mysql-plain", color: "#4479A1", label: "MySQL", angle: 180 },
			{ icon: "redis-plain", color: "#DC382D", label: "Redis", angle: 270 },
		],
	},
	{
		label: "DevOps / Cloud",
		radiusFactor: 0.5,
		duration: 90,
		reverse: true,
		ringClass: "hero-ring-devops",
		color: "rgba(236,72,153,0.15)",
		skills: [
			{ icon: "docker-plain", color: "#2496ED", label: "Docker", angle: 0 },
			{
				icon: "amazonwebservices-plain-wordmark",
				color: "#FF9900",
				label: "AWS",
				angle: 72,
			},
			{ icon: "nginx-plain", color: "#009639", label: "Nginx", angle: 144 },
			{
				icon: "github-plain",
				color: "#000000",
				label: "GitHub",
				angle: 216,
			},
			{ icon: "linux-plain", color: "#FCC624", label: "Linux", angle: 288 },
		],
	},
];

// ── OrbitRing ─────────────────────────────────────────────────────────────
function OrbitRing({
	layer,
	isDark,
}: {
	layer: (typeof LAYER_CONFIGS)[0] & { radius: number; iconSize: number };
	isDark: boolean;
}) {
	const { radius, duration, reverse, iconSize, ringClass, color, skills } =
		layer;
	const size = radius * 2;

	return (
		<div
			className={`hero-ring ${ringClass} absolute rounded-full`}
			style={{
				width: size,
				height: size,
				border: `1px solid ${color}`,
				animation: `spin ${duration}s linear infinite ${reverse ? "reverse" : ""}`,
			}}
		>
			{skills.map(({ icon, color: iconColor, label, angle }) => {
				const rad = (angle - 90) * (Math.PI / 180);
				const x = radius + radius * Math.cos(rad) - iconSize / 2;
				const y = radius + radius * Math.sin(rad) - iconSize / 2;

				return (
					<div
						key={icon}
						style={{
							position: "absolute",
							left: x,
							top: y,
							animation: `spin ${duration}s linear infinite ${reverse ? "" : "reverse"}`,
						}}
					>
						<motion.div
							animate={{ scale: [1, 1.15, 1] }}
							transition={{
								duration: 3,
								repeat: Infinity,
								delay: (angle / 360) * 3,
								ease: "easeInOut",
							}}
							title={label}
							style={{
								width: iconSize,
								height: iconSize,
								borderRadius: "50%",
								background: "rgba(255,255,255,0.06)",
								backdropFilter: "blur(8px)",
								WebkitBackdropFilter: "blur(8px)",
								border: `1px solid ${color}`,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								cursor: "pointer",
							}}
						>
							<i
								className={`devicon-${icon} colored`}
								style={{
									fontSize: iconSize * 0.52,
									color:
										!isDark && iconColor === "#000000" ? "#ffffff" : iconColor,
								}}
							/>
						</motion.div>
					</div>
				);
			})}
		</div>
	);
}

// ── Center Core ───────────────────────────────────────────────────────────
function CenterCore({ size }: { size: number }) {
	return (
		<div style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
			<motion.div
				animate={{ scale: [1, 1.05, 1] }}
				transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
				style={{
					width: size,
					height: size,
					borderRadius: "50%",
					background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: size * 0.28,
					fontFamily: "'Space Grotesk', sans-serif",
					fontWeight: 800,
					color: "#fff",
					boxShadow: "0 0 40px rgba(139,92,246,0.8)",
					margin: "0 auto",
				}}
			>
				{"</>"}
			</motion.div>
		</div>
	);
}

// ── Responsive Orbit Visualization ────────────────────────────────────────
function OrbitVisualization() {
	const containerRef = useRef<HTMLDivElement>(null);
	const [containerSize, setContainerSize] = useState(400);

	useEffect(() => {
		const observer = new ResizeObserver((entries) => {
			const { width, height } = entries[0].contentRect;
			setContainerSize(Math.min(width, height));
		});
		if (containerRef.current) observer.observe(containerRef.current);
		return () => observer.disconnect();
	}, []);

	const [isDark, setIsDark] = useState(true);

	useEffect(() => {
		const checkTheme = () => {
			setIsDark(
				document.documentElement.classList.contains("dark") ||
					window.matchMedia("(prefers-color-scheme: dark)").matches,
			);
		};
		checkTheme();
		const observer = new MutationObserver(checkTheme);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});
		return () => observer.disconnect();
	}, []);

	const layers = LAYER_CONFIGS.map((cfg) => {
		const radius = containerSize * cfg.radiusFactor;
		const iconSize = Math.max(30, Math.min(40, radius * 0.28));
		return { ...cfg, radius, iconSize };
	});

	const coreSize = Math.max(36, containerSize * 0.11);

	return (
		<div
			ref={containerRef}
			className="absolute inset-0 flex items-center justify-center"
		>
			{/* Center glow */}
			<div
				style={{
					position: "absolute",
					width: coreSize * 2.5,
					height: coreSize * 2.5,
					borderRadius: "50%",
					background:
						"radial-gradient(circle, rgba(139,92,246,0.4), transparent)",
					filter: "blur(20px)",
					animation: "pulse 3s ease-in-out infinite",
				}}
			/>

			{/* All orbit rings */}
			{layers.map((layer) => (
				<OrbitRing key={layer.label} layer={layer} isDark={isDark} />
			))}

			{/* Center LK core */}
			<CenterCore size={coreSize} />
		</div>
	);
}

// ── Hero ──────────────────────────────────────────────────────────────────
export function Hero() {
	const [currentText, setCurrentText] = useState("");
	const [isDeleting, setIsDeleting] = useState(false);
	const [loopNum, setLoopNum] = useState(0);
	const [typingSpeed, setTypingSpeed] = useState(100);

	useEffect(() => {
		let timer: NodeJS.Timeout;
		const handleType = () => {
			const i = loopNum % ROLES.length;
			const fullText = ROLES[i];

			setCurrentText(
				isDeleting
					? fullText.substring(0, currentText.length - 1)
					: fullText.substring(0, currentText.length + 1),
			);

			setTypingSpeed(isDeleting ? 50 : 100);

			if (!isDeleting && currentText === fullText) {
				timer = setTimeout(() => setIsDeleting(true), 1500);
			} else if (isDeleting && currentText === "") {
				setIsDeleting(false);
				setLoopNum(loopNum + 1);
				setTypingSpeed(500);
			} else {
				timer = setTimeout(handleType, typingSpeed);
			}
		};

		timer = setTimeout(handleType, typingSpeed);
		return () => clearTimeout(timer);
	}, [currentText, isDeleting, loopNum, typingSpeed]);

	return (
		<section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
			{/* Background orbs */}
			<div className="absolute inset-0 z-0">
				<div className="absolute top-1/4 left-1/4 w-96 h-96 hero-orb-1 rounded-full blur-[120px]" />
				<div className="absolute bottom-1/4 right-1/4 w-96 h-96 hero-orb-2 rounded-full blur-[120px]" />
			</div>

			<div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col md:grid md:grid-cols-2 gap-12 items-center">
				{/* ── Left: Text content ── */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="w-full"
				>
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 mb-6">
						<span className="w-2 h-2 rounded-full bg-violet animate-pulse" />
						Hello, World!
					</div>

					<h1 className="hero-title text-[2.5rem] md:text-5xl lg:text-7xl font-display font-bold text-white tracking-tight mb-4 leading-tight">
						<span className="hero-im">I'm</span>{" "}
						<span className="hero-name text-gradient text-glow">
							Laxmi Khatri
						</span>
					</h1>

					<div className="h-16 md:h-16 mb-6 flex items-center">
						<p className="hero-typing text-xl md:text-2xl lg:text-3xl font-medium text-purple">
							{currentText}
							<span className="animate-[pulse_1s_infinite] border-r-2 border-purple ml-1 h-6 md:h-8 inline-block align-middle" />
						</p>
					</div>

					<p className="hero-subtitle text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
						Building scalable products used by 12M+ users. Specializing in
						real-time systems, AI integrations, and high-performance web
						applications.
					</p>

					<div className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full">
						<a
							href="#projects"
							className="w-full sm:w-auto justify-center px-8 py-4 rounded-full glass-card border-violet/50 text-white font-semibold hover:border-violet hover:shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all flex items-center gap-2 group min-h-[44px]"
						>
							View My Work
							<ArrowRight
								size={18}
								className="group-hover:translate-x-1 transition-transform"
							/>
						</a>
						<a
							href="#contact"
							className="w-full sm:w-auto text-center px-8 py-4 rounded-full bg-transparent border border-white text-white font-semibold hover:bg-white/5 transition-colors min-h-[44px]"
						>
							Hire Me
						</a>
					</div>

					<div className="flex items-center gap-6">
						<SocialLink
							href="https://linkedin.com/in/laxmi-khatri"
							icon={<Linkedin size={22} />}
						/>
						<SocialLink
							href="https://github.com/laxmi-khatri"
							icon={<Github size={22} />}
						/>
						<SocialLink
							href="mailto:laxmi64khatri@gmail.com"
							icon={<Mail size={22} />}
						/>
					</div>
				</motion.div>

				{/* ── Right: Responsive orbit ── */}
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 1, delay: 0.4 }}
					className="relative w-full aspect-square max-h-[560px] mt-10 md:mt-0"
				>
					<OrbitVisualization />
				</motion.div>
			</div>
		</section>
	);
}

// ── SocialLink ────────────────────────────────────────────────────────────
function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="social-link w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all hover:-translate-y-1"
		>
			{icon}
		</a>
	);
}
