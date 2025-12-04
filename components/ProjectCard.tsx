'use client';

import { motion } from 'framer-motion';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, hero_image, category, project_url } = project.metadata;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group"
    >
      <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-[4/3] mb-4">
        <img
          src={`${hero_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
          alt={title}
          width="400"
          height="300"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {project_url && (
          <a
            href={project_url}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center"
          >
            <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View Project →
            </span>
          </a>
        )}
      </div>
      
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-primary uppercase tracking-wide">
            {category.value}
          </span>
        </div>
        <h3 className="text-xl font-bold mb-2 text-gray-900">{title}</h3>
        <p className="text-gray-600 text-sm line-clamp-2">{description}</p>
      </div>
    </motion.article>
  );
}