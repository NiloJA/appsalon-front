import { parse, formatISO } from 'date-fns'

export const convertToIso = (strDate) => {
    const newDate = parse(strData, 'dd/MM/yyy', new Date())
    console.log(newDate)
}