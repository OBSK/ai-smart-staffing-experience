import { SkillTag as SkillTagType } from "../_types";

interface SkillTagProps {
  skill: SkillTagType;
  onClick?: () => void;
  interactive?: boolean;
}

export function SkillTag({ skill, onClick, interactive = false }: SkillTagProps) {
  const renderLevelIndicator = (level: number) => (
    <div className="level-indicator">
      {[1, 2, 3, 4, 5].map((dot) => (
        <div
          key={dot}
          className={`level-dot ${dot <= level ? "active" : ""}`}
        />
      ))}
    </div>
  );

  const Component = onClick || interactive ? 'button' : 'div';
  const className = `skill-tag skill-tag-${skill.category} ${interactive ? "hover:shadow-md transition-shadow" : ""}`;
  
  return (
    <Component 
        type={onClick ? "button" : undefined}
        className={className}
        onClick={onClick}
    >
      <span>{skill.name}</span>
      {renderLevelIndicator(skill.level)}
    </Component>
  );
}
