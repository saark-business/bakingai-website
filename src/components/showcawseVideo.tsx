const VideoShowcase = () => {
  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            See Our Platform in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how our AI-powered solutions transform businesses across
            industries
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-card">
          <div className="aspect-video">
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              controls
            >
              <source
                src="/demo.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Video overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

          {/* Play indicator (optional visual element) */}
          <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium">
            Live Demo
          </div>
        </div>

        {/* Optional features list below video */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-zapier-blue/10 rounded-full flex items-center justify-center mx-auto">
              <div className="w-6 h-6 bg-zapier-blue rounded-full"></div>
            </div>
            <h3 className="font-semibold text-foreground">
              Smart Campaign Automation
            </h3>
            <p className="text-sm text-muted-foreground">
              AI-powered email sequences and nurture campaigns
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-12 h-12 bg-zapier-blue/10 rounded-full flex items-center justify-center mx-auto">
              <div className="w-6 h-6 bg-zapier-blue rounded-full"></div>
            </div>
            <h3 className="font-semibold text-foreground">
              Lead Scoring & Segmentation
            </h3>
            <p className="text-sm text-muted-foreground">
              Intelligent customer profiling and targeting
            </p>
          </div>

          <div className="space-y-2">
            <div className="w-12 h-12 bg-zapier-blue/10 rounded-full flex items-center justify-center mx-auto">
              <div className="w-6 h-6 bg-zapier-blue rounded-full"></div>
            </div>
            <h3 className="font-semibold text-foreground">
              Real-time Analytics
            </h3>
            <p className="text-sm text-muted-foreground">
              AI-driven insights and performance optimization
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
