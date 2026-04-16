'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateSlackExportAction } from '@/actions';

interface SlackExportButtonProps {
  readonly planningId: string;
}

/**
 * Button to copy planning as Slack-formatted text.
 */
export function SlackExportButton({ planningId }: SlackExportButtonProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleCopy = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const result = await generateSlackExportAction(planningId);

      if (result.success && result.data) {
        await navigator.clipboard.writeText(result.data);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button variant="outline" onClick={handleCopy} disabled={isLoading}>
      {isCopied ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="mr-2 h-4 w-4" />
          Copy to Slack
        </>
      )}
    </Button>
  );
}
