import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileText, Sparkles, Layout, Download, CheckCircle, ArrowRight, Zap, Shield, Palette } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col relative overflow-hidden">
      {/* Animated background gradient mesh */}
      <div className="absolute inset-0 gradient-mesh opacity-60 dark:opacity-30" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px] animate-pulse delay-700" />
      
      {/* Navbar */}
      <nav className="glass border-b border-white/20 dark:border-white/10 sticky top-0 z-50 backdrop-blur-2xl bg-white/70 dark:bg-gray-950/70">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl blur-lg opacity-70 animate-glow" />
              <div className="relative bg-gradient-to-br from-purple-600 to-cyan-500 p-2.5 rounded-xl shadow-lg">
                <FileText className="h-6 w-6 text-white" />
              </div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              ResumeWise
            </span>
          </div>
          <div className="flex gap-3">
            <ThemeToggle />
            <Button variant="ghost" onClick={() => navigate('/auth')} className="text-base hover:bg-purple-50 dark:hover:bg-purple-950/30">
              Sign In
            </Button>
            <Button onClick={() => navigate('/auth')} className="btn-shimmer bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white shadow-lg shadow-purple-500/30 text-base">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex-1 relative">
        <section className="py-24 md:py-40 relative">
          <div className="container mx-auto px-6 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-blue-500/10 border border-purple-200/50 dark:border-purple-500/20 text-purple-700 dark:text-purple-300 text-sm font-semibold mb-8 animate-slide-up backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>Powered by Gemini AI • 100% Free</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 animate-fade-in">
              <span className="bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 dark:from-white dark:via-purple-200 dark:to-white bg-clip-text text-transparent">
                Craft Your Perfect
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Dream Resume
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
              Stand out from the crowd with stunning templates, AI-powered content, 
              and instant job description matching. Land your dream job faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button 
                size="lg" 
                className="h-14 px-10 text-lg font-semibold bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white shadow-2xl shadow-purple-500/40 btn-shimmer"
                onClick={() => navigate('/auth')}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Build My Resume Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="h-14 px-10 text-lg font-semibold border-2 border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-950/30" 
                onClick={() => navigate('/auth')}
              >
                <Layout className="mr-2 h-5 w-5" />
                View Templates
              </Button>
            </div>
            
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-8 items-center text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="font-medium">100% Free</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="font-medium">No Credit Card</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span className="font-medium">ATS-Friendly</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-28 relative z-10">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                Everything you need to get hired
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">Powerful features that make resume building effortless</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Feature 1 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-purple-100/50 dark:border-purple-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Layout className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Beautiful Templates</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Choose from 13+ professionally designed, ATS-friendly templates. Switch designs instantly with a single click.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-blue-100/50 dark:border-blue-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">AI Content Writer</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Let our advanced AI generate professional summaries, compelling bullet points, and tailored content instantly.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-cyan-100/50 dark:border-cyan-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Job Match Analysis</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Get instant feedback on how well your resume matches job descriptions. Optimize for ATS systems.
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-green-100/50 dark:border-green-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Download className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Instant Export</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Download your resume as a perfectly formatted PDF, ready to send to recruiters in seconds.
                  </p>
                </div>
              </div>

              {/* Feature 5 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-purple-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-violet-100/50 dark:border-violet-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-violet-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Secure Storage</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Your data is encrypted and stored securely. Access your resumes anytime, anywhere with cloud sync.
                  </p>
                </div>
              </div>

              {/* Feature 6 */}
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <div className="relative glass dark:glass-dark p-8 rounded-3xl shadow-xl border-2 border-orange-100/50 dark:border-orange-500/20 card-hover h-full">
                  <div className="h-16 w-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                    <Palette className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Full Customization</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                    Customize colors, fonts, spacing, and layout. Make your resume truly unique and memorable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-24 relative z-10">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-16 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              Why Job Seekers Choose ResumeWise
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { title: "ATS-Optimized", desc: "Pass applicant tracking systems" },
                { title: "Real-time Preview", desc: "See changes instantly" },
                { title: "AI-Powered", desc: "Smart content suggestions" },
                { title: "100% Free", desc: "No hidden costs ever" }
              ].map((feature, i) => (
                <div key={i} className="glass dark:glass-dark p-6 rounded-2xl border-2 border-purple-100/50 dark:border-purple-500/20 card-hover">
                  <CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-28 relative z-10">
          <div className="container mx-auto px-6">
            <div className="relative max-w-5xl mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-3xl blur-2xl opacity-20" />
              <div className="relative glass dark:glass-dark p-16 rounded-3xl border-2 border-purple-200/50 dark:border-purple-500/20 text-center shadow-2xl">
                <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Ready to Land Your Dream Job?
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
                  Join thousands of job seekers who've crafted winning resumes with ResumeWise. Start building for free today!
                </p>
                <Button 
                  size="lg" 
                  className="h-16 px-12 text-lg font-semibold bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 text-white shadow-2xl shadow-purple-500/40 btn-shimmer"
                  onClick={() => navigate('/auth')}
                >
                  <Sparkles className="mr-2 h-6 w-6" />
                  Start Building Now - It's Free!
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-12 bg-white/50 dark:bg-gray-950/50 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-purple-600 to-cyan-500 p-2 rounded-lg">
              <FileText className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              ResumeWise
            </span>
          </div>
          <p className="text-gray-600 dark:text-gray-400">&copy; {new Date().getFullYear()} ResumeWise. Empowering careers with AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
