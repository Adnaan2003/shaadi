import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileDown } from "lucide-react";
import { TemplateConfig } from "@/types/biodata";
import { useToast } from "@/hooks/use-toast";

interface TemplateSelectorProps {
  templates: TemplateConfig[];
  onGenerate: (templateId: string) => void;
  onGenerateAll: () => void;
  isGenerating: boolean;
}

export const TemplateSelector = ({
  templates,
  onGenerate,
  onGenerateAll,
  isGenerating,
}: TemplateSelectorProps) => {
  const { toast } = useToast();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card/60 backdrop-blur-xl p-8 rounded-2xl border border-border/50 shadow-card">
        <div>
          <h2 className="text-4xl font-display font-bold bg-gradient-romantic bg-clip-text text-transparent mb-2">
            Choose Your Template
          </h2>
          <p className="text-muted-foreground">Select from 100 professionally designed templates</p>
        </div>
        <Button
          onClick={onGenerateAll}
          disabled={isGenerating}
          className="gap-2 bg-gradient-romantic hover:shadow-glow transition-all duration-300"
          size="lg"
        >
          <FileDown className="w-5 h-5" />
          Download All Templates
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {templates.map((template, idx) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="overflow-hidden hover:shadow-glow transition-all duration-300 group cursor-pointer bg-card/80 backdrop-blur-sm border-border/50">
              <div
                className="h-44 flex items-center justify-center text-5xl relative overflow-hidden"
                style={{ backgroundColor: template.color }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-black/0 via-black/0 to-black/20" />
                <div className="absolute inset-0 bg-gradient-elegant opacity-0 group-hover:opacity-100 transition-all duration-300" />
                <span className="relative z-10 transform group-hover:scale-110 transition-transform duration-300">
                  {template.thumbnail}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-display font-semibold text-foreground mb-2 line-clamp-1">
                  {template.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2 min-h-[40px]">
                  {template.description}
                </p>
                <Button
                  onClick={() => onGenerate(template.id)}
                  disabled={isGenerating}
                  className="w-full gap-2 bg-primary hover:bg-primary/90 transition-all"
                  size="sm"
                >
                  <Download className="w-4 h-4" />
                  Generate PDF
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
