import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  allBlogArticles,
  editorialCalendar,
  publishingCadenceReport,
  scheduledBlogArticles,
} from '@/blog/data';
import {
  PROGRAMMATIC_SEO_PUBLICATION_BANDS,
  PROGRAMMATIC_SEO_RULES,
} from '@/content/programmaticSeoRules';
import { formatDate, formatTime } from '@/blog/utils/dates';

const EditorialCalendar = () => {
  const healthStatus =
    publishingCadenceReport.errors.length > 0
      ? 'Needs attention'
      : publishingCadenceReport.warnings.length > 0
        ? 'Warning'
        : 'Healthy';

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Editorial Calendar | Polped"
        description="Internal overview of the Programmatic SEO calendar, publishing cadence and upcoming scheduled articles."
        url="https://www.polped.com/editorial-calendar"
      />
      <Navbar />

      <main className="px-4 pb-16 pt-36 sm:px-6 sm:pt-40 lg:px-8 lg:pt-32">
        <div className="mx-auto max-w-7xl space-y-10">
          <section className="surface-panel-strong rounded-[2rem] bg-gradient-hero px-6 py-10 sm:px-10 sm:py-12">
            <div className="max-w-4xl space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.26em] text-primary">
                Internal Publishing View
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
                Editorial calendar and cadence health
              </h1>
              <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                This page shows what is already published, what is scheduled next and whether the
                current Programmatic SEO cadence still respects the daily publishing target.
              </p>
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <Card className="surface-panel rounded-[1.75rem] border-border/80">
              <CardHeader>
                <CardTitle className="text-lg">Publishing target</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                5 to 30 articles per day depending on the active quarterly band
              </CardContent>
            </Card>

            <Card className="surface-panel rounded-[1.75rem] border-border/80">
              <CardHeader>
                <CardTitle className="text-lg">Hard minimum</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                At least 1 article every {PROGRAMMATIC_SEO_RULES.minimumPublicationGapDays} days
              </CardContent>
            </Card>

            <Card className="surface-panel rounded-[1.75rem] border-border/80">
              <CardHeader>
                <CardTitle className="text-lg">Published now</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                {allBlogArticles.length} live articles
              </CardContent>
            </Card>

            <Card className="surface-panel rounded-[1.75rem] border-border/80">
              <CardHeader>
                <CardTitle className="text-lg">Cadence health</CardTitle>
              </CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">
                {healthStatus}
              </CardContent>
            </Card>
          </section>

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
            <Card className="surface-panel rounded-[1.75rem] border-border/80">
              <CardHeader>
                <CardTitle className="text-2xl">Upcoming scheduled articles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {editorialCalendar.map((item) => (
                  <div
                    key={`${item.slug}-${item.scheduledFor}`}
                    className="rounded-[1.25rem] border border-border/80 bg-background/75 p-4"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
                        <p className="text-sm text-muted-foreground">
                          {item.category} · {item.language}
                          {item.isTechnical ? ' · technical' : ''}
                          {item.funnel ? ` · ${item.funnel}` : ''}
                          {item.persona ? ` · ${item.persona}` : ''}
                          {item.vertical ? ` · ${item.vertical}` : ''}
                        </p>
                      </div>

                      <div className="text-sm font-medium text-primary">
                        {formatDate(item.scheduledFor)}{item.publishTime ? ` · ${formatTime(`${item.scheduledFor}T${item.publishTime}:00`)}` : ''}
                      </div>
                    </div>
                  </div>
                ))}

                {editorialCalendar.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No upcoming scheduled articles are currently configured.
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="surface-panel rounded-[1.75rem] border-border/80">
                <CardHeader>
                  <CardTitle className="text-2xl">Publishing rules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
                  <p>Primary language: {PROGRAMMATIC_SEO_RULES.defaultArticleLanguage}</p>
                  <p>
                    Secondary language enabled:{' '}
                    {PROGRAMMATIC_SEO_RULES.secondaryLanguageEnabled ? 'yes' : 'no'}
                  </p>
                  <p>
                    Language alternation:{' '}
                    {PROGRAMMATIC_SEO_RULES.alternateLanguages ? 'enabled' : 'disabled'}
                  </p>
                  <p>Technical article language: {PROGRAMMATIC_SEO_RULES.technicalArticlesLanguage}</p>
                  <p>Scheduled coverage: {PROGRAMMATIC_SEO_RULES.scheduledCoverageDays} days</p>
                  <p>Queue currently planned until: {PROGRAMMATIC_SEO_RULES.scheduledEndDate}</p>
                  <p>Featured articles on homepage: {PROGRAMMATIC_SEO_RULES.featuredArticlesOnHomepage}</p>
                  <div className="pt-2">
                    {PROGRAMMATIC_SEO_PUBLICATION_BANDS.map((band) => (
                      <p key={`${band.start}-${band.end}`}>
                        {band.start} to {band.end}: {band.postsPerDay} posts/day
                      </p>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="surface-panel rounded-[1.75rem] border-border/80">
                <CardHeader>
                  <CardTitle className="text-2xl">Queue status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
                  <p>{scheduledBlogArticles.length} scheduled full articles are already in the project.</p>
                  <p>{publishingCadenceReport.errors.length} cadence errors detected.</p>
                  <p>{publishingCadenceReport.warnings.length} cadence warnings detected.</p>
                </CardContent>
              </Card>

              {(publishingCadenceReport.errors.length > 0 ||
                publishingCadenceReport.warnings.length > 0) && (
                <Card className="surface-panel rounded-[1.75rem] border-border/80">
                  <CardHeader>
                    <CardTitle className="text-2xl">Cadence diagnostics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
                    {publishingCadenceReport.errors.map((message) => (
                      <p key={message}>{message}</p>
                    ))}
                    {publishingCadenceReport.warnings.map((message) => (
                      <p key={message}>{message}</p>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default EditorialCalendar;
