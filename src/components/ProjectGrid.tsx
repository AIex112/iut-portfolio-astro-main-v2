import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Project } from '../database/types';

interface Props {
	projects: Project[];
	/** Affiche les boutons de filtre par technologie */
	filter?: boolean;
	/** Nombre maximum de projets affichés (accueil) */
	limit?: number;
}

const COLORS = ['dk', 'ac', '', 'rd', '', 'dk'];
// Largeurs des cases sur une grille de 3 colonnes : 2+1, 1+2, 2+1… comme une planche de comics.
const PATTERN = [2, 1, 1, 2];

export default function ProjectGrid({ projects, filter = false, limit }: Props) {
	const [active, setActive] = useState('Tous');

	// Liste de toutes les technologies utilisées, sans doublon
	const techs = useMemo(
		() => ['Tous', ...Array.from(new Set(projects.flatMap((p) => p.technologies)))],
		[projects],
	);

	// On garde l'index d'origine pour numéroter les projets (01, 02…) même après un filtre
	const shown = projects
		.map((project, index) => ({ project, index }))
		.filter(({ project }) => active === 'Tous' || project.technologies.includes(active))
		.slice(0, limit);

	// Calcul de la largeur de chaque case ; la dernière comble la ligne pour ne laisser aucun trou
	let fill = 0;
	const cards = shown.map(({ project, index }, j) => {
		let span = PATTERN[j % PATTERN.length];
		if (j === shown.length - 1) span = 3 - fill;
		fill = (fill + span) % 3;
		return { project, index, span, color: COLORS[index % COLORS.length] };
	});

	return (
		<>
			{filter && (
				<div className="filters">
					{techs.map((t) => (
						<button
							key={t}
							type="button"
							className={`fbtn bang ${t === active ? 'on' : ''}`}
							onClick={() => setActive(t)}
						>
							{t}
						</button>
					))}
				</div>
			)}

			<div className="g pj">
				{cards.map(({ project: p, index, span, color }) => (
					<a
						// la clé change si la largeur change : la case est recréée et rejoue son apparition
						key={`${p.slug}-${span}`}
						href={`/projets/${p.slug}`}
						className={`pn pcard rv tilt c${span} ${color}`}
						data-f={index % 2 ? 'r' : 'l'}
						style={{ '--d': `${(index % 3) * 0.1}s` } as CSSProperties}
						suppressHydrationWarning
					>
						<span className="img">
							<span className="num bang">{String(index + 1).padStart(2, '0')}</span>
							<img src={p.image} alt={p.name} loading="lazy" />
						</span>
						<h3 className="bang">{p.name}</h3>
						<div>
							{p.technologies.map((t) => (
								<span className="tag" key={t}>{t}</span>
							))}
						</div>
						<p>{p.description}</p>
						<span className="go">Voir le projet →</span>
					</a>
				))}
				{cards.length === 0 && <p className="empty">Aucun projet avec cette technologie.</p>}
			</div>
		</>
	);
}
