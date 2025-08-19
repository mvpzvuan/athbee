
const db = require('../models');
const crypto = require('crypto');
const Utils = require('../utils');

const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class Raw_sourcesDBApi {

    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const raw_sources = await db.raw_sources.create(
            {
                id: data.id || undefined,

        source_name: data.source_name
        ||
        null
            ,

        url: data.url
        ||
        null
            ,

        published_at: data.published_at
        ||
        null
            ,

            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        return raw_sources;
    }

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const raw_sourcesData = data.map((item, index) => ({
                id: item.id || undefined,

                source_name: item.source_name
            ||
            null
            ,

                url: item.url
            ||
            null
            ,

                published_at: item.published_at
            ||
            null
            ,

            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const raw_sources = await db.raw_sources.bulkCreate(raw_sourcesData, { transaction });

        return raw_sources;
    }

    static async update(id, data, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const raw_sources = await db.raw_sources.findByPk(id, {}, {transaction});

        const updatePayload = {};

        if (data.source_name !== undefined) updatePayload.source_name = data.source_name;

        if (data.url !== undefined) updatePayload.url = data.url;

        if (data.published_at !== undefined) updatePayload.published_at = data.published_at;

        updatePayload.updatedById = currentUser.id;

        await raw_sources.update(updatePayload, {transaction});

        return raw_sources;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const raw_sources = await db.raw_sources.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of raw_sources) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of raw_sources) {
                await record.destroy({transaction});
            }
        });

        return raw_sources;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const raw_sources = await db.raw_sources.findByPk(id, options);

        await raw_sources.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await raw_sources.destroy({
            transaction
        });

        return raw_sources;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const raw_sources = await db.raw_sources.findOne(
            { where },
            { transaction },
        );

        if (!raw_sources) {
            return raw_sources;
        }

        const output = raw_sources.get({plain: true});

        return output;
    }

    static async findAll(filter, options) {
        const limit = filter.limit || 0;
        let offset = 0;
        let where = {};
        const currentPage = +filter.page;

        const user = (options && options.currentUser) || null;

        offset = currentPage * limit;

        const orderBy = null;

        const transaction = (options && options.transaction) || undefined;

        let include = [];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

                if (filter.source_name) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'raw_sources',
                            'source_name',
                            filter.source_name,
                        ),
                    };
                }

                if (filter.url) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'raw_sources',
                            'url',
                            filter.url,
                        ),
                    };
                }

            if (filter.published_atRange) {
                const [start, end] = filter.published_atRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    published_at: {
                    ...where.published_at,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    published_at: {
                    ...where.published_at,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.active !== undefined) {
                where = {
                    ...where,
                    active: filter.active === true || filter.active === 'true'
                };
            }

            if (filter.createdAtRange) {
                const [start, end] = filter.createdAtRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.gte]: start,
                        },
                    };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.lte]: end,
                        },
                    };
                }
            }
        }

        const queryOptions = {
            where,
            include,
            distinct: true,
            order: filter.field && filter.sort
                ? [[filter.field, filter.sort]]
                : [['createdAt', 'desc']],
            transaction: options?.transaction,
            logging: console.log
        };

        if (!options?.countOnly) {
            queryOptions.limit = limit ? Number(limit) : undefined;
            queryOptions.offset = offset ? Number(offset) : undefined;
        }

        try {
            const { rows, count } = await db.raw_sources.findAndCountAll(queryOptions);

            return {
                rows: options?.countOnly ? [] : rows,
                count: count
            };
        } catch (error) {
            console.error('Error executing query:', error);
            throw error;
        }
    }

    static async findAllAutocomplete(query, limit, offset) {
        let where = {};

        if (query) {
            where = {
                [Op.or]: [
                    { ['id']: Utils.uuid(query) },
                    Utils.ilike(
                        'raw_sources',
                        'source_name',
                        query,
                    ),
                ],
            };
        }

        const records = await db.raw_sources.findAll({
            attributes: [ 'id', 'source_name' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['source_name', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.source_name,
        }));
    }

};

