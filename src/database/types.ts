// Types partagés pour les données du site (src/database/*.json).
// Seuls slug, name, description, image et technologies sont obligatoires :
// tous les autres champs sont optionnels et ne s'affichent que s'ils existent.

export interface Stat {
	value: string;
	label: string;
}

export interface Project {
	slug: string;
	name: string;
	description: string;
	image: string;
	technologies: string[];
	gallery?: string[]; // images supplémentaires (la page projet affiche image + gallery)
	year?: string;
	context?: string; // ex : "SAÉ 2.03", "Projet personnel", "Stage"
	role?: string;
	duration?: string;
	challenge?: string; // Le défi
	solution?: string; // La solution
	result?: string; // Le résultat
	stats?: Stat[]; // chiffres clés
	features?: string[]; // fonctionnalités clés
	link?: string; // lien vers le site / dépôt
}

export interface Skill {
	symbol: string;
	name: string;
	text: string;
}
