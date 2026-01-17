import AppLayout from '@/layouts/app-layout'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ARModelCard, ARModelCardCanvas, ARModelCardContent } from '@/components/ar-model-card'
import { EarthModel } from '@/components/model/earth'
import { ARScene } from './components/ar-scene'

export default function App() {
  return (
    <AppLayout>
      <section className="container mx-auto flex flex-col items-center gap-2 py-8 text-center md:py-16 lg:py-20 xl:gap-4">
        <h1 className="text-primary leading-tighter text-4xl font-semibold tracking-tight text-balance lg:leading-[1.1] lg:font-semibold xl:text-5xl xl:tracking-tight max-w-4xl">
          Pengenalan Tata Surya AR
        </h1>
        <p className="text-foreground max-w-3xl text-base text-balance sm:text-lg">
          Jelajahi keajaiban alam semesta melalui simulasi 3D dan pengalaman Augmented Reality yang interaktif. Pilih planet untuk memulai eksplorasi mendalam.
        </p>
      </section>

      <section className="container mx-auto px-2">
        <ARModelCard>
          <ARModelCardCanvas>
            <ARScene>
              <EarthModel />
            </ARScene>
          </ARModelCardCanvas>
          <ARModelCardContent>
            <Accordion
              type="single"
              collapsible
              className="w-full"
            >
              <AccordionItem value="earth">
                <AccordionTrigger>Bumi</AccordionTrigger>
                <AccordionContent className="text-left space-y-2">
                  <p>
                    <strong>Bumi</strong> adalah planet ketiga dari Matahari dan satu-satunya tempat di alam semesta yang diketahui mendukung kehidupan.
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Diameter: 12.742 km</li>
                    <li>Jarak dari Matahari: 149,6 juta km</li>
                    <li>Periode Rotasi: 24 jam</li>
                    <li>Periode Revolusi: 365,25 hari</li>
                    <li>Satelit Alami: Bulan</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ARModelCardContent>
        </ARModelCard>
      </section>
    </AppLayout>
  )
}
