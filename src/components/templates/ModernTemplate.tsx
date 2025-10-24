import type { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function ModernTemplate({ data }: TemplateProps) {
  const fontClass = data.fontFamily === 'serif' ? 'font-serif' : data.fontFamily === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <div className={`p-12 bg-white text-gray-900 ${fontClass}`}>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">{data.fullName || 'Your Name'}</h1>
        <p className="text-xl text-gray-600 mb-4">{data.jobTitle || 'Job Title'}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      </div>

      {data.summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Summary</h2>
          <div className="text-sm text-gray-700 whitespace-pre-line">{data.summary}</div>
        </div>
      )}

      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-base">{exp.position}</h3>
                <span className="text-sm text-gray-600">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{exp.company}</p>
              <div className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</div>
            </div>
          ))}
        </div>
      )}

      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-base">{edu.degree} in {edu.field}</h3>
                <span className="text-sm text-gray-600">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
              </div>
              <p className="text-sm text-gray-600">{edu.school}</p>
            </div>
          ))}
        </div>
      )}

      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, i) => (
              <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Projects</h2>
          {data.projects.map((project) => (
            <div key={project.id} className="mb-4">
              <h3 className="font-semibold text-base mb-1">{project.title}</h3>
              <p className="text-sm text-gray-700 mb-2">{project.description}</p>
              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{tech}</span>
                  ))}
                </div>
              )}
              <div className="flex gap-3 text-xs text-blue-600">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GitHub
                  </a>
                )}
                {project.linkedinUrl && (
                  <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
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
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Links</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            {data.socialLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline capitalize"
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      )}

      {data.languages.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-blue-600 mb-2 border-b-2 border-blue-600 pb-1">Languages</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            {data.languages.map((lang) => (
              <span key={lang.id} className="text-gray-700">
                {lang.name} <span className="text-gray-500">({lang.proficiency})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
