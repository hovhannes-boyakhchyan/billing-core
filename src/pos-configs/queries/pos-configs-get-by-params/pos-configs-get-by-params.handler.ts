import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { PosConfigsGetQuery } from './pos-configs-get-by-params.query';
import { PosConfigsEntityRepository } from '../../db/pos-configs';
import { PosConfigs } from '../../PosConfigs';

@QueryHandler(PosConfigsGetQuery)
export class PosConfigsGetHandler implements IQueryHandler<PosConfigsGetQuery> {
  constructor(
    private readonly posConfigsEntityRepository: PosConfigsEntityRepository,
  ) {}

  async execute(): Promise<PosConfigs | null> {
    return this.posConfigsEntityRepository.findOneByParams({});
  }
}
