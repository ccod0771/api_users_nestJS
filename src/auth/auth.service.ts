import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) {}

    async Login(email: string, password: string){
        const user = await this.prisma.user.findUnique({
            where: { email },
        })

        if(!user)
        {
            throw new UnauthorizedException("Credentials error");        
        }

        const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      throw new UnauthorizedException('Credenciais inválidas')
    }

    const token = this.jwtService.sign({
        sub: user.id,
        email: user.email,
    })
    return {
        acess_token: token,
    }


        

}
}
