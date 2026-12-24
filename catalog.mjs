// IT Help Desk knowledge base and search tool.

export const ISSUES = [
  {
    title: 'Windows computer cannot connect to the internet',
    category: 'network',
    keywords: ['internet', 'wifi', 'no connection', 'network'],
    steps: [
      'Check whether Wi-Fi or Ethernet is enabled.',
      'Confirm whether other devices can access the internet.',
      'Run ipconfig to inspect the IP address and default gateway.',
      'Ping the default gateway to test local network connectivity.',
      'If the gateway responds, test an external address and DNS resolution.'
    ],
    escalation: 'Escalate if multiple devices are affected or the network gateway is unreachable.'
  },
  {
    title: 'DNS resolution failure',
    category: 'dns',
    keywords: ['dns', 'website', 'domain', 'name resolution'],
    steps: [
      'Run nslookup google.com to test DNS resolution.',
      'Check the configured DNS server.',
      'Try querying a trusted public DNS server.',
      'If public DNS works, investigate the local DNS server or network configuration.'
    ],
    escalation: 'Escalate if the internal DNS server remains unavailable or multiple users are affected.'
  },
  {
    title: 'Computer receives an APIPA address',
    category: 'dhcp',
    keywords: ['apipa', '169.254', 'dhcp', 'ip address'],
    steps: [
      'Run ipconfig /all and check the IPv4 address.',
      'Confirm the network cable or Wi-Fi connection.',
      'Try ipconfig /release followed by ipconfig /renew.',
      'Check whether the DHCP server is reachable.'
    ],
    escalation: 'Escalate if the device continues receiving a 169.254.x.x address.'
  },
  {
    title: 'Microsoft 365 sign-in problem',
    category: 'microsoft365',
    keywords: ['microsoft 365', 'office', 'outlook', 'login', 'sign in'],
    steps: [
      'Confirm the username and check for typing errors.',
      'Check internet connectivity.',
      'Confirm whether the account works through the Microsoft 365 web portal.',
      'Check for password expiry or account lockout.',
      'Record any error message before escalating.'
    ],
    escalation: 'Escalate suspected account lockouts, access-policy issues or service outages.'
  },
  {
    title: 'Windows blue screen error',
    category: 'windows',
    keywords: ['bsod', 'blue screen', 'crash', 'minidump'],
    steps: [
      'Record the stop code shown on the blue screen.',
      'Check whether recent drivers, updates or hardware changes occurred.',
      'Review relevant errors in Event Viewer.',
      'Inspect available crash dumps in C:\\Windows\\Minidump.',
      'Use WinDbg to analyse a dump when appropriate.'
    ],
    escalation: 'Escalate recurring crashes, suspected hardware failure or issues requiring advanced dump analysis.'
  }
];

export const SEARCH_BOOKS = 'search_it_knowledge';


export const BOOK_TOOLS = [
  {
    name: SEARCH_BOOKS,
    description: 'Search the IT help desk knowledge base for troubleshooting guidance.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Describe the IT problem, error message, or symptoms.'
        }
      },
      required: ['query']
    },
    annotations: { readOnlyHint: true },
  },
];

export function searchBooks(args) {
  const query = String(args.query || '').toLowerCase().trim();

  if (!query) {
    return { error: 'Please describe the IT problem you need help with.' };
  }

  const matches = ISSUES.filter((issue) => {
    const searchableText = [
      issue.title,
      issue.category,
      ...issue.keywords,
      ...issue.steps,
      issue.escalation
    ].join(' ').toLowerCase();

    return query.split(/\s+/).some((word) =>
      word.length > 2 && searchableText.includes(word)
    );
  });

  return { issues: matches };
}

