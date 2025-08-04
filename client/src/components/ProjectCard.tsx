import { Card, CardContent } from "@/components/ui/card";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const projectImages = [
  "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
  "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200"
];

const statusColors = {
  planning: "bg-blue-500",
  "in-progress": "bg-green-500",
  completed: "bg-purple-500"
};

const statusLabels = {
  planning: "Planning",
  "in-progress": "In Progress", 
  completed: "Completed"
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Card 
      className="glass-panel hover:scale-105 transition-all duration-200 animate-float"
      style={{ animationDelay: `${index * 0.5}s` }}
    >
      <CardContent className="p-6">
        <img 
          src={project.imageUrl || projectImages[index % projectImages.length]}
          alt={project.title}
          className="w-full h-32 object-cover rounded-xl mb-4"
        />
        <h4 className="font-semibold text-gray-800 mb-2">{project.title}</h4>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {project.description || "No description available"}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${statusColors[project.status as keyof typeof statusColors] || 'bg-gray-500'}`}></div>
            <span className="text-sm text-gray-600">
              {statusLabels[project.status as keyof typeof statusLabels] || project.status}
            </span>
          </div>
          <span className="text-sm text-gray-500">{project.progress}% complete</span>
        </div>
      </CardContent>
    </Card>
  );
}
