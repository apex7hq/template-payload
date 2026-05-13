import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Media, Project } from '@/payload-types';

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const thumbnail = project.thumbnail as Media;
    const imageUrl = thumbnail?.url || '';
    const imageAlt = thumbnail?.alt || project.title;

    return (
        <Link href={`/projects/${project.slug}`} className="group block overflow-hidden rounded-lg border border-border-subtle bg-background-surface hover:border-border-default transition-colors">
            <div className="relative aspect-video w-full overflow-hidden">
                {imageUrl && (
                    <Image
                        src={imageUrl}
                        alt={imageAlt}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                )}
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-text-default group-hover:text-ui-default transition-colors">
                    {project.title}
                </h3>
            </div>
        </Link>
    );
};

export default ProjectCard;
