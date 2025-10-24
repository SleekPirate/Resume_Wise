import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function CreativeTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-gradient-to-br from-purple-50 to-pink-50 text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Creative Header */}
      <div className="text-center mb-8">
        <div className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-full mb-3">
          <h1 className="text-3xl font-bold">{data.fullName}</h1>
        </div>
        <p className="text-xl text-purple-700 font-semibold">{data.jobTitle}</p>
        <div className="flex justify-center gap-3 mt-3 text-sm text-gray-600">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>•</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>•</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        
        {/* Social Links */}
        {data.socialLinks.length > 0 && (
          <div className="flex justify-center gap-4 mt-3">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="text-purple-600 text-sm hover:underline">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="mb-6 bg-white rounded-lg p-4 shadow-sm">
          <h2 className="text-lg font-bold text-purple-600 mb-2">About Me</h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="col-span-2 space-y-6">
          {/* Experience */}
          {data.experience.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-bold text-purple-600 mb-3">Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-4 last:mb-0">
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-purple-700 font-medium">{exp.company}</p>
                  <p className="text-xs text-gray-600 mb-1">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </p>
                  <p className="text-gray-700 text-sm">{exp.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-bold text-purple-600 mb-3">Projects</h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4 last:mb-0">
                  <h3 className="font-bold text-gray-900">{proj.title}</h3>
                  <p className="text-gray-700 text-sm mb-1">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-1">
                      {proj.technologies.map((tech, i) => (
                        <span key={i} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Education */}
          {data.education.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-bold text-purple-600 mb-3">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 last:mb-0">
                  <h3 className="font-bold text-sm text-gray-900">{edu.degree}</h3>
                  <p className="text-xs text-gray-700">{edu.field}</p>
                  <p className="text-xs text-purple-700">{edu.school}</p>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-bold text-purple-600 mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span key={index} className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-2 py-1 rounded text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {data.languages.length > 0 && (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h2 className="text-lg font-bold text-purple-600 mb-3">Languages</h2>
              {data.languages.map((lang) => (
                <div key={lang.id} className="mb-2 last:mb-0">
                  <p className="text-sm font-medium text-gray-900">{lang.name}</p>
                  <p className="text-xs text-gray-600 capitalize">{lang.proficiency}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
