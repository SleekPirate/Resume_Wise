import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function VibrantTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Vibrant Header */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-6 rounded-2xl mb-6 shadow-lg">
        <h1 className="text-4xl font-extrabold mb-2">{data.fullName}</h1>
        <p className="text-xl mb-3">{data.jobTitle}</p>
        <div className="flex flex-wrap gap-3 text-sm">
          {data.email && <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">{data.email}</span>}
          {data.phone && <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">{data.phone}</span>}
          {data.location && <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full">{data.location}</span>}
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex gap-3 mt-3">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="bg-white text-purple-600 px-3 py-1 rounded-full text-sm font-medium hover:scale-105 transition">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <div className="bg-white rounded-xl p-5 mb-5 shadow-md">
          <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            About Me
          </h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="bg-white rounded-xl p-5 mb-5 shadow-md">
          <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="border-l-4 border-purple-400 pl-4">
                <div className="flex justify-between items-start mb-1">
                  <div>
                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                    <p className="text-purple-700 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                    {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="text-gray-700 text-sm">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="bg-white rounded-xl p-5 mb-5 shadow-md">
          <h2 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-3">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.projects.map((proj) => (
              <div key={proj.id} className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-lg p-4 border border-pink-200">
                <h3 className="font-bold text-gray-900 mb-1">{proj.title}</h3>
                <p className="text-gray-700 text-sm mb-2">{proj.description}</p>
                {proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {proj.technologies.map((tech, i) => (
                      <span key={i} className="text-xs bg-white text-pink-700 px-2 py-0.5 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex gap-2 text-xs">
                  {proj.liveUrl && <a href={proj.liveUrl} className="text-pink-600 font-medium">Live ↗</a>}
                  {proj.githubUrl && <a href={proj.githubUrl} className="text-pink-600 font-medium">Code ↗</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Education */}
        {data.education.length > 0 && (
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3">
              Education
            </h2>
            {data.education.map((edu) => (
              <div key={edu.id} className="mb-3 last:mb-0">
                <h3 className="font-bold text-sm text-gray-900">{edu.degree}</h3>
                <p className="text-xs text-gray-700">{edu.field}</p>
                <p className="text-xs text-blue-700">{edu.school}</p>
              </div>
            ))}
          </div>
        )}

        {/* Skills */}
        {data.skills.length > 0 && (
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h2 className="text-lg font-bold bg-gradient-to-r from-cyan-600 to-teal-600 bg-clip-text text-transparent mb-3">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span key={index} className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Languages */}
        {data.languages.length > 0 && (
          <div className="bg-white rounded-xl p-5 shadow-md">
            <h2 className="text-lg font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent mb-3">
              Languages
            </h2>
            {data.languages.map((lang) => (
              <div key={lang.id} className="mb-2 last:mb-0">
                <p className="font-medium text-gray-900 text-sm">{lang.name}</p>
                <p className="text-xs text-gray-600 capitalize">{lang.proficiency}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
