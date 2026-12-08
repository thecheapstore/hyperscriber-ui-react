import React from 'react';
import { Users, Mail, Copy, Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const TO = 'manasvi@calibreassociates.com';
const SUBJECT = 'Talent campaign brief';
const BODY = [
  'Brand:',
  'City or region:',
  'Talent needed (influencers, UGC creators, models or actors):',
  'Campaign goal:',
  'Timeline:',
].join('\n');

const enc = encodeURIComponent;
const MAILTO = `mailto:${TO}?subject=${enc(SUBJECT)}&body=${enc(BODY)}`;

// Web compose links, so the brief can be sent from a desktop browser even when
// no default email app is set up (where a plain mailto link does nothing).
const WEB_MAIL = [
  {
    name: 'Gmail',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(TO)}&su=${enc(SUBJECT)}&body=${enc(BODY)}`,
  },
  {
    name: 'Outlook',
    href: `https://outlook.office.com/mail/deeplink/compose?to=${enc(TO)}&subject=${enc(SUBJECT)}&body=${enc(BODY)}`,
  },
  {
    name: 'Yahoo Mail',
    href: `https://compose.mail.yahoo.com/?to=${enc(TO)}&subject=${enc(SUBJECT)}&body=${enc(BODY)}`,
  },
];

// Phones and tablets hand mailto links to their mail app (with their own app
// picker), so they go straight there. Mouse based devices get the chooser.
const isTouchDevice = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(pointer: coarse)').matches &&
  !window.matchMedia('(any-pointer: fine)').matches;

const SendBriefButton = () => {
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState<'email' | 'brief' | null>(null);

  const copy = async (what: 'email' | 'brief') => {
    const text = what === 'email' ? TO : `To: ${TO}\nSubject: ${SUBJECT}\n\n${BODY}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice()) return; // let the mailto link open the mail app
    e.preventDefault();
    setOpen(true);
  };

  const option =
    'flex w-full items-center justify-between rounded-pill border border-hairline bg-canvas px-5 py-3.5 text-left font-medium text-ink transition-colors hover:bg-surface-soft';

  return (
    <>
      <Button
        asChild
        variant="default"
        className="w-full rounded-pill py-6 bg-ink hover:bg-ink/90 text-inverse-ink transition-colors"
      >
        <a href={MAILTO} onClick={onClick} data-testid="send-brief">
          Send Your Brief <Users className="ml-2 h-4 w-4" />
        </a>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md rounded-block">
          <DialogHeader>
            <DialogTitle>Send your brief</DialogTitle>
            <DialogDescription>
              Choose how you want to email our Talent Manager. A short brief template is filled in for you.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2.5 pt-2">
            {WEB_MAIL.map((m) => (
              <a
                key={m.name}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className={option}
                onClick={() => setOpen(false)}
              >
                <span>Open in {m.name}</span>
                <ExternalLink className="h-4 w-4 text-ink/60" />
              </a>
            ))}
            <a href={MAILTO} className={option} onClick={() => setOpen(false)}>
              <span>Default email app</span>
              <Mail className="h-4 w-4 text-ink/60" />
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" className={option} onClick={() => copy('email')}>
                <span>{copied === 'email' ? 'Copied' : 'Copy email'}</span>
                {copied === 'email' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 text-ink/60" />}
              </button>
              <button type="button" className={option} onClick={() => copy('brief')}>
                <span>{copied === 'brief' ? 'Copied' : 'Copy brief'}</span>
                {copied === 'brief' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 text-ink/60" />}
              </button>
            </div>
            <p className="pt-1 text-center text-sm text-ink/60">{TO}</p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SendBriefButton;
