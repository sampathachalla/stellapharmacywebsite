import { Badge } from '@astryxdesign/core'
import { Button } from '../../../shared/components/ui/Button.jsx'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'

function ServiceAction({ service, inverse = false }) {
  if (!service.href) return null

  return (
    <Button
      href={service.href}
      variant={inverse ? 'secondary' : 'text'}
      size="compact"
      className="mt-[var(--space-xs)]"
    >
      {service.actionLabel}
    </Button>
  )
}

export function PrescriptionServicesPanel({ services }) {
  const [featuredService, ...supportingServices] = services

  return (
    <section
      id="prescriptions"
      className="scroll-mt-[var(--header-height)]"
      aria-label="Prescription services"
    >
      <div className="relative left-1/2 grid w-[min(94vw,96rem)] -translate-x-1/2 overflow-hidden rounded-[calc(var(--stella-radius-surface)*2)] border border-[var(--stella-color-rule)] bg-[var(--stella-color-paper)] shadow-[0_1rem_3rem_rgb(37_53_81_/_12%)] min-[60rem]:grid-cols-[1.15fr_1fr]">
        <article
          id="featured-prescriptions"
          className="group relative min-h-[46rem] overflow-hidden scroll-mt-[calc(var(--header-height)+var(--space-lg))] max-[59.99rem]:min-h-[34rem]"
        >
          <MediaFrame
            mediaId={featuredService.mediaId}
            className="h-full min-h-[inherit] rounded-none bg-[var(--stella-color-paper-3)] [&_img]:object-contain [&_video]:object-contain"
          />
          <div className="absolute inset-x-0 bottom-0 grid justify-items-start gap-[var(--space-sm)] bg-gradient-to-t from-[rgb(21_25_26_/_92%)] via-[rgb(21_25_26_/_68%)] to-transparent p-[var(--space-2xl)] pt-32 text-white">
            <Badge variant="green" label="Featured prescription service" />
            <h4 className="text-[clamp(1.75rem,3vw,3rem)] leading-tight text-white">
              {featuredService.title}
            </h4>
            <p className="max-w-[46ch] text-white/85">{featuredService.description}</p>
            <ServiceAction service={featuredService} inverse />
          </div>
        </article>

        <div
          id="supporting-prescriptions"
          className="grid scroll-mt-[calc(var(--header-height)+var(--space-lg))] sm:grid-cols-2"
        >
          {supportingServices.map((service, index) => (
            <article
              className={`grid min-h-[23rem] grid-rows-[auto_1fr] overflow-hidden border-[var(--stella-color-rule)] ${
                index % 3 === 0
                  ? 'bg-[var(--stella-color-paper)]'
                  : index % 3 === 1
                    ? 'bg-[var(--stella-color-paper-3)]'
                    : 'bg-[var(--stella-color-well)]'
              } sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(-n+2)]:border-b`}
              key={service.id}
            >
              <div className="grid justify-items-start content-start gap-[var(--space-xs)] p-[var(--space-xl)]">
                <h4 className="text-[clamp(1.35rem,2vw,2rem)] leading-tight text-balance">
                  {service.title}
                </h4>
                <p className="text-[var(--stella-color-ink-2)]">{service.description}</p>
                <ServiceAction service={service} />
              </div>
              <MediaFrame
                mediaId={service.mediaId}
                className="min-h-56 self-end rounded-none bg-transparent [&_img]:object-contain [&_video]:object-contain"
                aspectRatio="16 / 9"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
