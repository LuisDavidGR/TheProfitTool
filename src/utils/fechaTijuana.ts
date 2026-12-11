const timeZone = 'America/Tijuana';

function partes(fecha:Date) : Record<string, string>{
    return new Intl.DateTimeFormat('en-CA',{
        timeZone: timeZone,
        year: 'numeric',month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
    }).formatToParts(fecha).reduce<Record<string, string>>((acumulador, part) => {

        if (part.type !== 'literal') acumulador[part.type] = part.value;
        return acumulador
    }, {})
}

export function ahoraTijuana(fecha: Date = new Date()): string {
    const parte = partes(fecha);
    return `${parte.year}-${parte.month}-${parte.day}T${parte.hour}:${parte.minute}:${parte.second}`;
}

export function hoyTijuana(fecha: Date = new Date()): string {
    return ahoraTijuana(fecha).slice(0,10);
}

export function fechaHoraTijuana(valor: string): {fecha: string; hora:string}{
     if (/[zZ]$|[+-]\d{2}:\d{2}$/.test(valor)) {
    const local = ahoraTijuana(new Date(valor))
    return { fecha: local.slice(0, 10), hora: local.slice(11, 16) }
  }
  return { fecha: valor.slice(0, 10), hora: valor.slice(11, 16) }
}
