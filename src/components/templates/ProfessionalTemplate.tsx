import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function ProfessionalTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Header with accent bar */}
      <div className="border-l-4 border-blue-600 pl-4 mb-6">
        <h1 className="text-4xl font-bold text-gray-900">{data.fullName}</h1>
        <p className="text-xl text-blue-600 mt-1">{data.jobTitle}</p>
      </div>

      {/* Contact Info */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
        {data.email && <span>{data.email}</span>}
        {data.phone && <span>•</span>}
        {data.phone && <span>{data.phone}</span>}
        {data.location && <span>•</span>}
        {data.location && <span>{data.location}</span>}
      </div>

      {/* Social Links */}
      {data.socialLinks.length > 0 && (
        <div className="flex flex-wrap gap-3 text-sm mb-6">
          {data.socialLinks.map((link) => (
            <a key={link.id} href={link.url} className="text-blue-600 hover:underline">
              {link.platform}
            </a>
          ))}
        </div>
      )}

      {/* Summary */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 mb-2 uppercase tracking-wide">Professional Summary</h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wide">Experience</h2>
          {data.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-gray-900">{exp.position}</h3>
                  <p className="text-gray-700">{exp.company}</p>
                </div>
                <span className="text-sm text-gray-600">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </span>
              </div>
              <p className="text-gray-700 text-sm">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wide">Projects</h2>
          {data.projects.map((proj) => (
            <div key={proj.id} className="mb-4">
              <h3 className="font-bold text-gray-900">{proj.title}</h3>
              <p className="text-gray-700 text-sm mb-1">{proj.description}</p>
              {proj.technologies.length > 0 && (
                <p className="text-xs text-gray-600 mb-1">Tech: {proj.technologies.join(', ')}</p>
              )}
              <div className="flex gap-3 text-xs">
                {proj.liveUrl && <a href={proj.liveUrl} className="text-blue-600">Live Demo</a>}
                {proj.githubUrl && <a href={proj.githubUrl} className="text-blue-600">GitHub</a>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wide">Education</h2>
          {data.education.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-900">{edu.degree} in {edu.field}</h3>
                  <p className="text-gray-700">{edu.school}</p>
                </div>
                <span className="text-sm text-gray-600">
                  {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wide">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-blue-600 mb-3 uppercase tracking-wide">Languages</h2>
          <div className="flex flex-wrap gap-3">
            {data.languages.map((lang) => (
              <span key={lang.id} className="text-gray-700 text-sm">
                {lang.name} ({lang.proficiency})
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
