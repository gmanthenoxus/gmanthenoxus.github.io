import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

/*
  Interactive shadcn primitives, themed to the Noxus brand and composed
  inside one React island so their hydrated context (tabs, accordion,
  tooltip, dialog) actually works under Astro. Drop in with client:visible.
*/

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line p-6">
      <p className="mb-4 font-heading text-xs font-bold uppercase tracking-[0.18em] text-muted">
        {title}
      </p>
      {children}
    </div>
  );
}

export default function PrimitivesIsland() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="grid gap-5 lg:grid-cols-2">
        <Block title="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
        </Block>

        <Block title="Badge">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </Block>

        <Block title="Tabs">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="trivia">Trivia</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="pt-3 text-sm text-muted">
              Tabs split a passion page into overview, stats, and play without leaving the page.
            </TabsContent>
            <TabsContent value="stats" className="pt-3 text-sm text-muted">
              Real numbers only. No invented metrics.
            </TabsContent>
            <TabsContent value="trivia" className="pt-3 text-sm text-muted">
              Trivia feeds the engagement layer.
            </TabsContent>
          </Tabs>
        </Block>

        <Block title="Accordion">
          <Accordion type="single" collapsible>
            <AccordionItem value="a">
              <AccordionTrigger>What counts as shipped?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted">
                Live and usable by someone other than me.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>What counts as building?</AccordionTrigger>
              <AccordionContent className="text-sm text-muted">
                Active work with real progress, not yet public.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Block>

        <Block title="Tooltip">
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline">Hover me</Button>
              </TooltipTrigger>
              <TooltipContent>Tooltips explain, they do not hide critical info.</TooltipContent>
            </Tooltip>
            <span className="text-sm text-muted">Keyboard-focusable too.</span>
          </div>
        </Block>

        <Block title="Dialog">
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Quiz result</DialogTitle>
                <DialogDescription>
                  This is where a shareable engagement result could live.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Close</Button>
                </DialogClose>
                <Button>Share</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Block>

        <div className="lg:col-span-2">
          <Block title="Card (hover lift + gradient top accent)">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {["Athlee", "Anime World Quiz", "Sneaker Tracker"].map((t) => (
                <Card
                  key={t}
                  className="group overflow-hidden pt-0 transition-all duration-200 hover:-translate-y-1 hover:border-noxus-green hover:shadow-lg"
                >
                  <div className="bg-noxus-gradient h-1.5 w-full" />
                  <CardHeader className="pt-5">
                    <CardTitle className="font-heading">{t}</CardTitle>
                    <CardDescription>One of the builds. Hover to feel the lift.</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm text-muted">
                    Base surface card composed from shadcn, themed to Noxus tokens.
                  </CardContent>
                  <CardFooter>
                    <Button variant="ghost" size="sm">
                      Open
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </Block>
        </div>
      </div>
    </TooltipProvider>
  );
}
