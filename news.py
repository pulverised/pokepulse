"""Build a small index of public announcement links."""
from html.parser import HTMLParser
from urllib.request import urlopen
from pathlib import Path
import json
import re

class Headlines(HTMLParser):
    path = None

    def __init__(self):
        super().__init__()
        self.items = {}

    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            href = dict(attrs).get('href', '')
            if re.fullmatch(r'/(?:en/)?news/[a-zA-Z0-9_-]+/?', href):
                self.path = href.rstrip('/').split('/')[-1]
                self.words = []

    def handle_data(self, data):
        if self.path:
            self.words.append(data)

    def handle_endtag(self, tag):
        if tag == 'a' and self.path:
            title = ' '.join(' '.join(self.words).split())
            if title and len(self.items) < 12:
                self.items[self.path] = title[:220]
            self.path = None

if __name__ == '__main__':
    parser = Headlines()
    with urlopen('https://pokemongo.com/en/news', timeout=30) as response:
        parser.feed(response.read().decode())
    if len(parser.items) < 3:
        raise ValueError('Keep previous headlines. Check official news markup.')
    Path('news.json').write_text(json.dumps(parser.items, ensure_ascii=False, indent=2)+'\n')
