import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function DesignerTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Designer Header with Creative Layout */}
      <div className="mb-8">
        <div className="flex items-end gap-4 mb-4">
          <div className="h-20 w-2 bg-gradient-to-b from-orange-500 to-pink-500"></div>
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{data.fullName}</h1>
            <p className="text-xl text-orange-600 mt-1">{data.jobTitle}</p>
          </div>
        </div>
        
        <div className="pl-6 space-y-1">
          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>|</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>|</span>}
            {data.location && <span>{data.location}</span>}
          </div>
          
          {data.socialLinks.length > 0 && (
            <div className="flex gap-3 text-sm">
              {data.socialLinks.map((link) => (
                <a key={link.id} href={link.url} className="text-orange-600 hover:underline">
                  {link.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Creative About */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-orange-600 mb-2 flex items-center gap-2">
            <span className="h-1 w-8 bg-orange-600"></span>
            About
          </h2>
          <p className="text-gray-700 leading-relaxed pl-10">{data.summary}</p>
        </div>
      )}

      {/* Portfolio / Projects */}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-orange-600 mb-3 flex items-center gap-2">
            <span className="h-1 w-8 bg-orange-600"></span>
            Portfolio
          </h2>
          <div className="pl-10 grid grid-cols-1 gap-4">
            {data.projects.map((proj) => (
              <div key={proj.id} className="border-l-4 border-orange-300 pl-4 py-2">
                <h3 className="font-bold text-gray-900 text-lg">{proj.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {proj.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-3 text-xs">
                  {proj.liveUrl && <a href={proj.liveUrl} className="text-orange-600 font-medium">View Project →</a>}
                  {proj.githubUrl && <a href={proj.githubUrl} className="text-orange-600 font-medium">See Code →</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-orange-600 mb-3 flex items-center gap-2">
            <span className="h-1 w-8 bg-orange-600"></span>
            Experience
          </h2>
          <div className="pl-10 space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="text-orange-700">{exp.company}</p>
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

      <div className="grid grid-cols-3 gap-6">
        {/* Education */}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-orange-600 mb-2 flex items-center gap-2">
              <span className="h-1 w-6 bg-orange-600"></span>
              Education
            </h2>
            <div className="pl-8 space-y-2">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <h3 className="font-bold text-sm text-gray-900">{edu.degree}</h3>
                  <p className="text-xs text-gray-700">{edu.field}</p>
                  <p className="text-xs text-orange-700">{edu.school}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-orange-600 mb-2 flex items-center gap-2">
              <span className="h-1 w-6 bg-orange-600"></span>
              Skills
            </h2>
            <div className="pl-8 flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span key={index} className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-orange-600 mb-2 flex items-center gap-2">
              <span className="h-1 w-6 bg-orange-600"></span>
              Languages
            </h2>
            <div className="pl-8 space-y-1">
              {data.languages.map((lang) => (
                <div key={lang.id} className="text-sm">
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  <span className="text-xs text-gray-600"> ({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
