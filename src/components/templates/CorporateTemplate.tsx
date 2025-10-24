import { ResumeData } from '@/stores/resumeStore';

interface TemplateProps {
  data: ResumeData;
}

export default function CorporateTemplate({ data }: TemplateProps) {
  return (
    <div className={`bg-white text-gray-900 p-8 font-${data.fontFamily}`}>
      {/* Corporate Header */}
      <div className="bg-gray-800 text-white p-6 -mx-8 -mt-8 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-1">{data.fullName}</h1>
            <p className="text-lg text-gray-300">{data.jobTitle}</p>
          </div>
          <div className="text-right text-sm">
            {data.email && <div>{data.email}</div>}
            {data.phone && <div>{data.phone}</div>}
            {data.location && <div>{data.location}</div>}
          </div>
        </div>
        
        {data.socialLinks.length > 0 && (
          <div className="flex gap-4 mt-3 text-sm">
            {data.socialLinks.map((link) => (
              <a key={link.id} href={link.url} className="text-gray-300 hover:text-white">
                {link.platform}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Professional Profile */}
      {data.summary && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-2 pb-1 border-b-2 border-gray-800">Professional Profile</h2>
          <p className="text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Main Column */}
        <div className="col-span-2 space-y-6">
          {/* Professional Experience */}
          {data.experience.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-3 pb-1 border-b-2 border-gray-800">Professional Experience</h2>
              {data.experience.map((exp) => (
                <div key={exp.id} className="mb-4">
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{exp.position}</h3>
                      <p className="text-gray-700 font-medium">{exp.company}</p>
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

          {/* Key Projects */}
          {data.projects.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-3 pb-1 border-b-2 border-gray-800">Key Projects</h2>
              {data.projects.map((proj) => (
                <div key={proj.id} className="mb-4">
                  <h3 className="font-bold text-gray-900">{proj.title}</h3>
                  <p className="text-gray-700 text-sm mb-1">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <p className="text-xs text-gray-600">Technologies: {proj.technologies.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Education */}
          {data.education.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-gray-800 mb-2 pb-1 border-b border-gray-800">Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-3 text-sm">
                  <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                  <p className="text-gray-700">{edu.field}</p>
                  <p className="text-gray-700">{edu.school}</p>
                  <p className="text-xs text-gray-600">{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</p>
                </div>
              ))}
            </div>
          )}

          {/* Core Skills */}
          {data.skills.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-gray-800 mb-2 pb-1 border-b border-gray-800">Core Skills</h2>
              <ul className="text-sm text-gray-700 space-y-1">
                {data.skills.map((skill, index) => (
                  <li key={index}>• {skill}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Languages */}
          {data.languages.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-gray-800 mb-2 pb-1 border-b border-gray-800">Languages</h2>
              <div className="text-sm text-gray-700 space-y-1">
                {data.languages.map((lang) => (
                  <div key={lang.id}>
                    <span className="font-medium">{lang.name}</span>
                    <br />
                    <span className="text-xs text-gray-600 capitalize">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
