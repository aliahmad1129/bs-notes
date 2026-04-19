'use client'
import { cva } from 'class-variance-authority'
import { buttonVariants } from 'fumadocs-ui/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'fumadocs-ui/components/ui/popover'
import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button'
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLinkIcon,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { cn } from '@/lib/cn'

const cache = new Map<string, string>()

export function LLMCopyButton({
  /**
   * A URL to fetch the raw Markdown/MDX content of page
   */
  markdownUrl,
}: {
  markdownUrl: string
}) {
  const [isLoading, setLoading] = useState(false)
  const [checked, onClick] = useCopyButton(async () => {
    const cached = cache.get(markdownUrl)
    if (cached) {
      return navigator.clipboard.writeText(cached)
    }

    setLoading(true)

    try {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/plain': fetch(markdownUrl).then(async (res) => {
            const content = await res.text()
            cache.set(markdownUrl, content)

            return content
          }),
        }),
      ])
    } finally {
      setLoading(false)
    }
  })

  return (
    <button
      className={cn(
        buttonVariants({
          color: 'secondary',
          size: 'sm',
          className: 'gap-2 [&_svg]:size-3.5 [&_svg]:text-fd-muted-foreground',
        })
      )}
      disabled={isLoading}
      onClick={onClick}
      type='button'
    >
      {checked ? <Check /> : <Copy />}
      Copy Markdown
    </button>
  )
}

const optionVariants = cva(
  'text-sm p-2 rounded-lg inline-flex items-center gap-2 hover:text-fd-accent-foreground hover:bg-fd-accent [&_svg]:size-4'
)

export function ViewOptions({
  markdownUrl,
  githubUrl,
}: {
  /**
   * A URL to the raw Markdown/MDX content of page
   */
  markdownUrl: string

  /**
   * Source file URL on GitHub
   */
  githubUrl: string
}) {
  const items = useMemo(() => {
    const pageUrl = markdownUrl.replace(/\.mdx$/, '')
    const fullPageUrl =
      typeof window !== 'undefined'
        ? new URL(pageUrl, window.location.origin)
        : 'loading'
    const q = `Read ${fullPageUrl}, I want to ask questions about it.`

    return [
      {
        title: 'Open in Gemini',
        href: 'https://gemini.google.com/app',
        onClick: () => {
          navigator.clipboard.writeText(q).then(() => {
            // alert('Google blocks apps from pre-filling the Gemini chat. The prompt is copied to your clipboard—please Paste (Ctrl+V) it in!');
            window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
          });
        },
        icon: (
          <svg
            fill='currentColor'
            role='img'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            <title>Google Gemini</title>
            <path d='M23.111 11.233c-.201-.192-.764-.59-1.076-.786l-1.082-.693-1.636-1.026c-1.46-1.066-2.585-2.029-3.523-3.14-1.047-1.222-1.748-2.617-2.128-4.226-.062-.275-.123-.55-.184-.82h-.018c-.066.29-.128.58-.19.865-.333 1.547-1.037 2.92-2.08 4.137-.923 1.096-2.021 2.05-3.486 3.094l-.326.23a105.105 105.105 0 0 0-2.222 1.59l-.497.355c-.244.17-.482.355-.715.549h-.002c-.063.14-.149.208-.261.208-.09 0-.171-.059-.226-.208a6.522 6.522 0 0 0 1.218-1.55c1.086-1.875 1.59-4.004 1.488-6.046-.088-1.823-.746-3.468-1.921-4.992l-.18-.23c-.158-.178-.456-.252-.619 0l-.18.232c-1.157 1.498-1.802 3.12-1.895 4.908-.109 2.046.388 4.184 1.464 6.07a6.233 6.233 0 0 0 .548.813c.189.24.417.45.698.636.195.132.399.255.614.368.513.268 1.05.474 1.625.641a10.97 10.97 0 0 1 2.502.993c1.396.793 2.535 1.83 3.42 3.109 1.154 1.67 1.859 3.597 1.879 5.766 0 .193.185.342.368.342.18 0 .341-.122.366-.312.015-1.168.223-2.316.634-3.411.397-1.077.962-2.096 1.666-3.031.867-1.127 1.942-2.083 3.197-2.839a9.697 9.697 0 0 1 2.164-1.002c1-.334 2.045-.526 3.103-.496.223.006.402-.178.402-.401 0-.154-.084-.287-.208-.352Z'/>
          </svg>
        ),
      },
      {
        title: 'Open in ChatGPT',
        href: `https://chatgpt.com/?${new URLSearchParams({
          hints: 'search',
          q,
        })}`,
        icon: (
          <svg
            fill='currentColor'
            role='img'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            <title>OpenAI</title>
            <path d='M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z' />
          </svg>
        ),
      },
      {
        title: 'Open in Claude',
        href: `https://claude.ai/new?${new URLSearchParams({
          q,
        })}`,
        icon: (
          <svg
            fill='currentColor'
            role='img'
            viewBox='0 0 24 24'
            xmlns='http://www.w3.org/2000/svg'
          >
            <title>Anthropic</title>
            <path d='M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z' />
          </svg>
        ),
      },
    ]
  }, [githubUrl, markdownUrl])

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          buttonVariants({
            color: 'secondary',
            size: 'sm',
            className: 'gap-2',
          })
        )}
      >
        Open
        <ChevronDown className='size-3.5 text-fd-muted-foreground' />
      </PopoverTrigger>
      <PopoverContent className='flex flex-col'>
        {items.map((item) => (
          <a
            className={cn(optionVariants())}
            href={item.href}
            key={item.href}
            onClick={(e) => {
              if ('onClick' in item && typeof item.onClick === 'function') {
                e.preventDefault();
                item.onClick();
              }
            }}
            rel='noreferrer noopener'
            target='_blank'
          >
            {item.icon}
            {item.title}
            <ExternalLinkIcon className='ms-auto size-3.5 text-fd-muted-foreground' />
          </a>
        ))}
      </PopoverContent>
    </Popover>
  )
}
