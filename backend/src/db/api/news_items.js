
const db = require('../models');
const crypto = require('crypto');
const Utils = require('../utils');

const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class News_itemsDBApi {

    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const news_items = await db.news_items.create(
            {
                id: data.id || undefined,

        title: data.title
        ||
        null
            ,

        url: data.url
        ||
        null
            ,

        source: data.source
        ||
        null
            ,

        source_type: data.source_type
        ||
        null
            ,

        published_at: data.published_at
        ||
        null
            ,

        category: data.category
        ||
        null
            ,

        priority: data.priority
        ||
        null
            ,

        urgency_reason: data.urgency_reason
        ||
        null
            ,

        summary: data.summary
        ||
        null
            ,

        bullets: data.bullets
        ||
        null
            ,

        sentiment: data.sentiment
        ||
        null
            ,

        impact_score: data.impact_score
        ||
        null
            ,

        confidence: data.confidence
        ||
        null
            ,

        language: data.language
        ||
        null
            ,

        translation_note: data.translation_note
        ||
        null
            ,

        duplicates_cluster_id: data.duplicates_cluster_id
        ||
        null
            ,

            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        return news_items;
    }

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const news_itemsData = data.map((item, index) => ({
                id: item.id || undefined,

                title: item.title
            ||
            null
            ,

                url: item.url
            ||
            null
            ,

                source: item.source
            ||
            null
            ,

                source_type: item.source_type
            ||
            null
            ,

                published_at: item.published_at
            ||
            null
            ,

                category: item.category
            ||
            null
            ,

                priority: item.priority
            ||
            null
            ,

                urgency_reason: item.urgency_reason
            ||
            null
            ,

                summary: item.summary
            ||
            null
            ,

                bullets: item.bullets
            ||
            null
            ,

                sentiment: item.sentiment
            ||
            null
            ,

                impact_score: item.impact_score
            ||
            null
            ,

                confidence: item.confidence
            ||
            null
            ,

                language: item.language
            ||
            null
            ,

                translation_note: item.translation_note
            ||
            null
            ,

                duplicates_cluster_id: item.duplicates_cluster_id
            ||
            null
            ,

            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const news_items = await db.news_items.bulkCreate(news_itemsData, { transaction });

        return news_items;
    }

    static async update(id, data, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const news_items = await db.news_items.findByPk(id, {}, {transaction});

        const updatePayload = {};

        if (data.title !== undefined) updatePayload.title = data.title;

        if (data.url !== undefined) updatePayload.url = data.url;

        if (data.source !== undefined) updatePayload.source = data.source;

        if (data.source_type !== undefined) updatePayload.source_type = data.source_type;

        if (data.published_at !== undefined) updatePayload.published_at = data.published_at;

        if (data.category !== undefined) updatePayload.category = data.category;

        if (data.priority !== undefined) updatePayload.priority = data.priority;

        if (data.urgency_reason !== undefined) updatePayload.urgency_reason = data.urgency_reason;

        if (data.summary !== undefined) updatePayload.summary = data.summary;

        if (data.bullets !== undefined) updatePayload.bullets = data.bullets;

        if (data.sentiment !== undefined) updatePayload.sentiment = data.sentiment;

        if (data.impact_score !== undefined) updatePayload.impact_score = data.impact_score;

        if (data.confidence !== undefined) updatePayload.confidence = data.confidence;

        if (data.language !== undefined) updatePayload.language = data.language;

        if (data.translation_note !== undefined) updatePayload.translation_note = data.translation_note;

        if (data.duplicates_cluster_id !== undefined) updatePayload.duplicates_cluster_id = data.duplicates_cluster_id;

        updatePayload.updatedById = currentUser.id;

        await news_items.update(updatePayload, {transaction});

        return news_items;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const news_items = await db.news_items.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of news_items) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of news_items) {
                await record.destroy({transaction});
            }
        });

        return news_items;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const news_items = await db.news_items.findByPk(id, options);

        await news_items.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await news_items.destroy({
            transaction
        });

        return news_items;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const news_items = await db.news_items.findOne(
            { where },
            { transaction },
        );

        if (!news_items) {
            return news_items;
        }

        const output = news_items.get({plain: true});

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

                if (filter.title) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'title',
                            filter.title,
                        ),
                    };
                }

                if (filter.url) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'url',
                            filter.url,
                        ),
                    };
                }

                if (filter.source) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'source',
                            filter.source,
                        ),
                    };
                }

                if (filter.urgency_reason) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'urgency_reason',
                            filter.urgency_reason,
                        ),
                    };
                }

                if (filter.summary) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'summary',
                            filter.summary,
                        ),
                    };
                }

                if (filter.bullets) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'bullets',
                            filter.bullets,
                        ),
                    };
                }

                if (filter.language) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'language',
                            filter.language,
                        ),
                    };
                }

                if (filter.translation_note) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'translation_note',
                            filter.translation_note,
                        ),
                    };
                }

                if (filter.duplicates_cluster_id) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'news_items',
                            'duplicates_cluster_id',
                            filter.duplicates_cluster_id,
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

            if (filter.impact_scoreRange) {
                const [start, end] = filter.impact_scoreRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    impact_score: {
                    ...where.impact_score,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    impact_score: {
                    ...where.impact_score,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.confidenceRange) {
                const [start, end] = filter.confidenceRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    confidence: {
                    ...where.confidence,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    confidence: {
                    ...where.confidence,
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

            if (filter.source_type) {
                where = {
                    ...where,
                source_type: filter.source_type,
            };
            }

            if (filter.category) {
                where = {
                    ...where,
                category: filter.category,
            };
            }

            if (filter.priority) {
                where = {
                    ...where,
                priority: filter.priority,
            };
            }

            if (filter.sentiment) {
                where = {
                    ...where,
                sentiment: filter.sentiment,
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
            const { rows, count } = await db.news_items.findAndCountAll(queryOptions);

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
                        'news_items',
                        'title',
                        query,
                    ),
                ],
            };
        }

        const records = await db.news_items.findAll({
            attributes: [ 'id', 'title' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['title', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.title,
        }));
    }

};

