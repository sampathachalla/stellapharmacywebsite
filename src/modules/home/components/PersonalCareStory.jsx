import { Divider } from '@astryxdesign/core'
import { MediaFrame } from '../../../shared/components/ui/MediaFrame.jsx'
import { PageSection } from '../../../shared/components/layout/PageSection.jsx'
import { SectionHeading } from '../../../shared/components/ui/SectionHeading.jsx'
import { careStory } from '../data/homeContent.js'

export function PersonalCareStory() {
  return (
    <PageSection id="care" labelledBy="care-heading" tone="ink">
      <div className="care-story">
        <MediaFrame mediaId={careStory.mediaId} aspectRatio="3 / 4" />
        <div className="care-story__body">
          <SectionHeading as="h2" id="care-heading" title={careStory.heading} />
          <Divider />
          <div className="care-story__paragraphs">
            {careStory.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </PageSection>
  )
}
