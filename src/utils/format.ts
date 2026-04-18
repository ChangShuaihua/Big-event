import { dayjs } from 'element-plus'

export const formatTime = (time: string | number | Date | undefined) =>
  dayjs(time).format('YYYY年MM月DD日')
