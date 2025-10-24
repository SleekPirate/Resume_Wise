import type { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function ClassicTemplate({ data }: TemplateProps) {
  const fontClass = data.fontFamily === 'serif' ? 'font-serif' : data.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <div className={`p-12 bg-white text-gray-900 ${fontClass}`}>
      <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
        <h1 className="text-3xl font-bold mb-2">{data.fullName || 'Your Name'}</h1>
        <p className="text-base mb-2">{data.jobTitle || 'Job Title'}</p>
        <div className="flex justify-center gap-4 text-sm">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Professional Summary</h2>
          <div className="text-sm whitespace-pre-line">{data.summary}</div>
        </div>
      )}

      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Work Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between mb-1">
                <h3 className="font-bold">{exp.position}</h3>
                <span className="text-sm">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-sm italic mb-1">{exp.company}</p>
              <div className="text-sm whitespace-pre-line">{exp.description}</div>
            </div>
          ))}
        </div>
      )}

      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between mb-1">
                <h3 className="font-bold">{edu.degree} in {edu.field}</h3>
                <span className="text-sm">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
              </div>
              <p className="text-sm italic">{edu.school}</p>
            </div>
          ))}
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Skills</h2>
          <p className="text-sm">{data.skills.join(', ')}</p>
        </div>
      )}

      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Projects</h2>
          {data.projects.map((project) => (
            <div key={project.id} className="mb-4">
              <h3 className="font-bold">{project.title}</h3>
              <p className="text-sm mb-1">{project.description}</p>
              {project.technologies.length > 0 && (
                <p className="text-sm text-gray-600 mb-1">
                  <strong>Technologies:</strong> {project.technologies.join(', ')}
                </p>
              )}
              <div className="flex gap-3 text-sm">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    GitHub
                  </a>
                )}
                {project.linkedinUrl && (
                  <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {data.socialLinks.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-2 uppercase">Professional Links</h2>
          <div className="flex flex-wrap gap-4 text-sm">
            {data.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline capitalize"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {data.languages.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-2 uppercase">Languages</h2>
          <div className="flex flex-wrap gap-4 text-sm">
            {data.languages.map((lang) => (
              <span key={lang.id}>
                {lang.name} <span className="text-gray-600">({lang.proficiency})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
