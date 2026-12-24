/** "Go deeper" text for each lesson page, written in separate JSON files: { "<lesson slug>": ["<page 1 text>", "<page 2 text>", ...] } */
import d01 from './deeper/d01.json'
import d02 from './deeper/d02.json'
import d03 from './deeper/d03.json'
import d04 from './deeper/d04.json'
import d05 from './deeper/d05.json'
import d06 from './deeper/d06.json'
import d07 from './deeper/d07.json'
import d08 from './deeper/d08.json'
import d09 from './deeper/d09.json'
import d10 from './deeper/d10.json'
import d11 from './deeper/d11.json'
import d12 from './deeper/d12.json'
import d13 from './deeper/d13.json'
import d14 from './deeper/d14.json'
import d15 from './deeper/d15.json'
import d16 from './deeper/d16.json'

export const deeper: Record<string, string[]> = Object.assign({}, d01, d02, d03, d04, d05, d06, d07, d08, d09, d10, d11, d12, d13, d14, d15, d16)
