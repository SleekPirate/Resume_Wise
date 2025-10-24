import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function TechTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-gray-50 text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Tech Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-6 rounded-lg mb-6">
        <h1 className="text-3xl font-bold mb-1">{data.fullName}</h1>
        <p className="text-lg mb-3">{data.jobTitle}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {data.email && <span className="bg-white/20 px-2 py-1 rounded">{data.email}</span>}
          {data.phone && <span className="bg-white/20 px-2 py-1 rounded">{data.phone}</span>}
          {data.location && <span className="bg-white/20 px-2 py-1 rounded">{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex gap-3 mt-3">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="text-white hover:underline text-sm">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-1 bg-cyan-600"></div>
            <h2 className="text-lg font-bold text-gray-900">About</h2>
          </div>
          <p className="text-gray-700 ml-3">{data.summary}</p>
        </div>
      )}

      {/* Tech Stack / Skills */}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-1 bg-cyan-600"></div>
            <h2 className="text-lg font-bold text-gray-900">Tech Stack</h2>
          </div>
          <div className="flex flex-wrap gap-2 ml-3">
            {data.skills.map((skill, index) => (
              <span key={index} className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-1 bg-cyan-600"></div>
            <h2 className="text-lg font-bold text-gray-900">Projects</h2>
          </div>
          <div className="ml-3 space-y-3">
            {data.projects.map((proj) => (
              <div key={proj.id} className="bg-white p-4 rounded-lg border-l-4 border-cyan-600">
                <h3 className="font-bold text-gray-900 mb-1">{proj.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {proj.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-cyan-100 text-cyan-800 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-xs">
                  {proj.liveUrl && <a href={proj.liveUrl} className="text-cyan-600 hover:underline">🔗 Live</a>}
                  {proj.githubUrl && <a href={proj.githubUrl} className="text-cyan-600 hover:underline">💻 Code</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-6 w-1 bg-cyan-600"></div>
            <h2 className="text-lg font-bold text-gray-900">Experience</h2>
          </div>
          <div className="ml-3 space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="text-cyan-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-sm text-gray-600">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-6">
        {/* Education */}
        {data.education.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-1 bg-cyan-600"></div>
              <h2 className="text-lg font-bold text-gray-900">Education</h2>
            </div>
            <div className="ml-3">
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <h3 className="font-bold text-sm text-gray-900">{edu.degree}</h3>
                  <p className="text-sm text-gray-700">{edu.field}</p>
                  <p className="text-sm text-cyan-700">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-6 w-1 bg-cyan-600"></div>
              <h2 className="text-lg font-bold text-gray-900">Languages</h2>
            </div>
            <div className="ml-3">
              {data.languages.map((lang) => (
                <div key={lang.id} className="mb-1">
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  <span className="text-sm text-gray-600"> - {lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
